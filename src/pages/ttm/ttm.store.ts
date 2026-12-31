import { defineStore } from "pinia"
import { questionsT, questionT } from "./ttm.types";
import ttmConst, {categorie} from "./ttm.const";
import { useScoreStore } from "../wizard/store.ts";



interface State {
    questions: questionsT,
    selectedQuestion: {
        theme: string,
        DefiOrQuestion: "defi" | "question",
        position: number,
        categorie: categorie
    },
    step: steps,
    activePlayerId: string
}


const defaultCategories: categorie[] = ['plaisir', 'scolaire', 'mature']
const getQuestions = async (): Promise<questionsT> => {
    const baseUrl = "http://192.168.1.133:3000";
    //  https://raw.githubusercontent.com/maldestor95/score/master/public/questions/fr/index.json
    // const baseUrl = "https://raw.githubusercontent.com/maldestor95/score/master/public/questions";

    const indexFile = (await (await fetch(`${baseUrl}/fr/index.json`)).json()) as {
        theme: string;
        file: string;
        categorie: categorie;
    }[];


    const questionsCollection = await Promise.all(
        indexFile.map(async (entry) => {
            const theme = await (await fetch(`${baseUrl}/fr/${entry.file}`)).json();
            // console.log(theme)
            return {
                theme: entry.theme,
                categorie: entry.categorie,
                questions: (theme.questions as questionT[] ?? []),
                defis: (theme.defis as questionT[] ?? []),
            };
        })
    );
    return questionsCollection
}
const stepsTable = [
    '',
    'categorie',
    'theme',
    'questionOrDefi',
    'question',
    'reponse',
    'resultat',
] as const

type steps = typeof stepsTable[number]

const getRandomItems=<ARR>(arr:ARR[], count = 4)=> {
    // Create a shallow copy so the original array isn't modified
    const copy = [...arr];

    // Fisher-Yates shuffle
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }

    return copy.slice(0, count);
}

export const useTtmStore = defineStore('ttm', {
    state: (): State => ({
        questions: [],
        selectedQuestion: {
            theme: '---',
            categorie: '---',
            DefiOrQuestion: 'question',
            position: -1
        },
        step: '',
        activePlayerId: ''
    }),
    getters: {
        getListThemes: (state) => { return state.questions.map(q => q.theme) },
        getListThemeForCategorie: (state) => {
            const availableThemes= 
            state.questions.filter(q => q.categorie == state.selectedQuestion.categorie).map(q => q.theme)

            const randomThemes=getRandomItems(availableThemes,4)
            return randomThemes
        },
        getActiveThemeQuestions: (state) => {
            return state.questions.filter(q => q.theme == state.selectedQuestion.theme)[0]
        },
        hasdefi: (state) => {
            const activeTheme = state.questions.filter(q => q.theme == state.selectedQuestion.theme)[0]
            if (activeTheme == undefined) return false;
            // if (Object.keys(activeTheme).includes('defis') == false) return false
            if (activeTheme.defis?.length == 0) return false
            return true
        },
        getActivePlayerId: (state) => { return state.activePlayerId },
        getCurrentScores: () => {
            const scoreStore = useScoreStore()
            return scoreStore.totalScore
        },
        getPossibleCategorie: (state): categorie[] => {
            if (state.activePlayerId == '') return defaultCategories

            const scoreStore = useScoreStore()
            const currentScore = scoreStore.getScore(scoreStore.getUsers.findIndex(u => u.userId == state.activePlayerId)
            )
            if (currentScore == 0) return defaultCategories
            return [ttmConst.trackPositions[currentScore - 1].categorie]
        },
        getQuestionsStats: (state) => {
            const stats = ttmConst.CATEGORIES.map(cat => {
                return { categorie:cat, count:state.questions.filter(q => q.categorie == cat).length }
            }
            )
            return  stats
        }
    },
    actions: {
        async loadQuestions() {
            this.questions = await getQuestions()
            this.step=""
        },
        setTheme(themeName: string) {
            this.selectedQuestion.theme = themeName
        },
        setCategorie(categoryName: categorie) {
            this.selectedQuestion.categorie = categoryName
        },
        setPosition(position = -2) {
            this.selectedQuestion.position = position
        },
        setDefiOrQuestion(DorQ: "defi" | "question" = "question") {
            this.selectedQuestion.DefiOrQuestion = DorQ
        },
        getQuestion() {
            const emptyQ = { Q: "", R: "", source: "" }

            if (this.questions == undefined) {  // force le chargement des questions
                this.loadQuestions()
            }

            if (this.selectedQuestion.position < 0 || this.selectedQuestion.position > 10 || this.selectedQuestion.theme == '---' || this.questions == undefined) return emptyQ

            if (this.selectedQuestion.DefiOrQuestion == 'defi') {
                const defis = this.getActiveThemeQuestions.defis
                return defis == undefined ? emptyQ : defis[this.selectedQuestion.position]
            }

            const result = this.getActiveThemeQuestions.questions[this.selectedQuestion.position-1]

            return result == undefined ? emptyQ : result;
        },
        setActivePlayer(pionID: string) {
            this.activePlayerId = pionID
            this.reinitQuestion()
        },
        setNextActivePlayer() {
            const scoreStore = useScoreStore()
            const nbusers = scoreStore.userList.length
            let userIdPosition = 0
            if (this.activePlayerId != '') {
                userIdPosition = scoreStore.getUsers.findIndex(u => u.userId == this.activePlayerId)
            }
            if (userIdPosition == nbusers - 1) userIdPosition = 0
            else userIdPosition = userIdPosition + 1

            this.setActivePlayer(scoreStore.userList[userIdPosition].userId)
            this.reinitQuestion()
        },
        correctAnswer() {
            const scoreStore = useScoreStore()
            const userIdPosition = scoreStore.getUsers.findIndex(u => u.userId == this.activePlayerId)
            if (userIdPosition > -1) {
                scoreStore.editCurrentRound(userIdPosition, this.selectedQuestion.position)
                scoreStore.newRound()
                this.setNextActivePlayer()
            }
        },
        wrongAnswer() {
            this.setNextActivePlayer()
        },
        reinitQuestion() {
            this.selectedQuestion = {
                theme: '---',
                categorie: '---',
                DefiOrQuestion: 'question',
                position: -1
            }
            this.step = 'categorie'
            
        },
        nextStep() {
            const avancement = stepsTable.indexOf(this.step)
            this.step = stepsTable[avancement + 1]
            
        },
        avancement(stepName: steps) {
            const avan=stepsTable.indexOf(stepName)
            return stepsTable.indexOf(this.step)-avan<0
        }
        
    }


}
)


