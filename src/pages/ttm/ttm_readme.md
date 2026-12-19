# Tu te mets combien


## Pages
*  selection theme
*  choix equipe sur le thème
   * 1/10 pas de choix identiques entre 2 équipes
 * Question/Résultat
 * Piste de progression

```mermaid
flowchart TB
    select(selection theme)
    estimate(choix equipe sur le thème
       * 1/10 pas de choix identiques entre 2 équipes
    )
    question(* Question/Résultat)
    progress( * Piste de progression)
    liste
    config(configuration
        nb questions
    langue)

select --> estimate-->question-->progress-->select
select --> quit


``` 
# path

http://localhost:3000/fr/index.json

Les questions françaises sont réparties dans un fichier JSON par thème dans
`src/pages/ttm/questions/fr/`. `index.json` contient la liste des thèmes et les
noms de leurs fichiers.

# prompt chatGPT
tu concois des questions réponses pour un jeu tu te mets combien.

tu dois creer une structure json sur ce format 

    {"theme":"",
    "questions":[
        {"Q":"","R":"","source":"","position":1},
        {"Q":"","R":"","source":"","position":2},
        {"Q":"","R":"","source":"","position":3},
        {"Q":"","R":"","source":"","position":4},
        {"Q":"","R":"","source":"","position":5},
        {"Q":"","R":"","source":"","position":6},
        {"Q":"","R":"","source":"","position":7},
        {"Q":"","R":"","source":"","position":8},
        {"Q":"","R":"","source":"","position":9},
        {"Q":"","R":"","source":"","position":10}
    ]
    }

Q est la question à poser,  R la réponse, S la source où l'on peut vérifier R que tu proposes,  la position est la difficulté en 1 et 10.

je te donnerai le thème et tu me proposeras les questions/reponses.
