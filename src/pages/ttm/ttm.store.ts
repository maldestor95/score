import { defineStore } from "pinia"
import { questionsT, questionT } from "./ttm.types";
import ttmConst from "./ttm.const";

interface State {
    questions: questionsT,
    categorie: categorie,
    selectedQuestion: {
        theme: string,
        DefiOrQuestion: "defi" | "question",
        position:number
    }
}

type categorie = 'plaisir' | 'mature' | 'improbable' | 'scolaire' | 'plaisir'|'challenge'|'';
const getQuestions = async (): Promise<questionsT> =>{
    // const baseUrl = "http://192.168.1.133:3000";
    const baseUrl =
         "https://raw.githubusercontent.com/maldestor95/score/master/public/questions";
     
    const indexFile = (await (await fetch(`${baseUrl}/fr/index.json`)).json()) as {
        theme: string;
        file: string;
     }[];
     

    const questionsCollection= await Promise.all(
        indexFile.map(async (entry) => {
            const theme = await (await fetch(`${baseUrl}/fr/${entry.file}`)).json();
            return {
                theme: entry.theme,
                questions: (theme.questions as questionT[]?? []),
                defis: (theme.defis as questionT[]?? []),
            };
        })
     );
     return questionsCollection
}

export const useTtmStore = defineStore('ttm', {
    state: (): State => ({
        questions: [],
        categorie: "",
        selectedQuestion: {
            theme: '---',
            DefiOrQuestion: 'question',
            position: -1
        }
    }),
    getters: {
        getListThemes: (state) => { return state.questions.map(q => q.theme) },
        getActiveThemeQuestions: (state) => {
            return state.questions.filter(q=>q.theme==state.selectedQuestion.theme)[0]
        },
        hasdefi: (state) => {
            const activeTheme = state.questions.filter(q => q.theme == state.selectedQuestion.theme)[0]
            if (activeTheme == undefined) return false;
            // if (Object.keys(activeTheme).includes('defis') == false) return false
            if (activeTheme.defis?.length==0) return false
            return true
        }

    },
    actions: {
        async loadQuestions() {
            this.questions = await getQuestions() 
        },
        setTheme(themeName:string) {
            this.selectedQuestion.theme=themeName
        },
        setPosition(position=-2) {
            this.selectedQuestion.position=position
        },
        setDefiOrQuestion(DorQ: "defi" | "question"="question") {
            this.selectedQuestion.DefiOrQuestion=DorQ
        },
        getQuestion() {
            const emptyQ= { Q:"", R:"", source:""}

            if (this.questions == undefined) {  // force le chargement des questions
                this.loadQuestions()
            }

            if (this.selectedQuestion.position < 0 || this.selectedQuestion.position > 10 || this.selectedQuestion.theme == '---' || this.questions == undefined) return emptyQ
            
            if (this.selectedQuestion.DefiOrQuestion == 'defi') {
                const defis = this.getActiveThemeQuestions.defis
                return defis == undefined ? emptyQ : defis[this.selectedQuestion.position]
            }

            const result= this.getActiveThemeQuestions.questions[this.selectedQuestion.position]
            
            return result == undefined ? emptyQ : result;
        }
    }


    }
)


