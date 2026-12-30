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

    {
    "theme": "Les Hauts-de-France",
    "categorie":"plaisir",
    "questions": [
        {
            "Q": "Quelle est la capitale administrative de la région Hauts-de-France ?",
            "R": "Lille",
            "source": "https://www.hauts-de-france.gouv.fr/region-et-institutions/portrait-de-la-region/chiffres-cles/chiffres-cles-de-la-region-hauts-de-france",
            "position": 1
        },
        {
            "Q": "Combien de départements composent la région Hauts-de-France ?",
            "R": "5 : le Nord, le Pas-de-Calais, la Somme, l'Oise et l'Aisne.",
            "source": "https://www.hauts-de-france.gouv.fr/region-et-institutions/portrait-de-la-region/chiffres-cles/chiffres-cles-de-la-region-hauts-de-france",
            "position": 2
        },
        {
            "Q": "Quelles sont les deux anciennes régions qui ont fusionné pour former les Hauts-de-France en 2016 ?",
            "R": "Le Nord-Pas-de-Calais et la Picardie.",
            "source": "https://www.hauts-de-france.gouv.fr/region-et-institutions/portrait-de-la-region",
            "position": 3
        },
        {
            "Q": "Dans quelle ville peut-on visiter la célèbre cathédrale Notre-Dame, connue pour ses dimensions exceptionnelles et son architecture gothique ?",
            "R": "À Amiens, dans la Somme.",
            "source": "https://www.france.fr/fr/destination/hauts-de-france/",
            "position": 4
        },
        {
            "Q": "Quelle spécialité culinaire du Nord est une tarte salée garnie de maroilles, fromage emblématique de la région ?",
            "R": "La tarte au maroilles.",
            "source": "https://www.france.fr/fr/destination/hauts-de-france/",
            "position": 5
        },
        {
            "Q": "Quel grand musée, antenne du célèbre musée parisien, a ouvert ses portes à Lens en 2012 ?",
            "R": "Le Louvre-Lens.",
            "source": "https://www.louvrelens.fr/",
            "position": 6
        },
        {
            "Q": "Quelle bataille médiévale remportée par Philippe Auguste en 1214 s'est déroulée dans l'actuel département du Nord ?",
            "R": "La bataille de Bouvines.",
            "source": "https://www.hauts-de-france.gouv.fr/region-et-institutions/portrait-de-la-region/histoire/lhistoire-de-la-region-hauts-de-france",
            "position": 7
        },
        {
            "Q": "Quelle ville des Hauts-de-France est célèbre pour sa grande braderie annuelle, considérée comme l'un des plus grands marchés aux puces d'Europe ?",
            "R": "Lille.",
            "source": "https://www.lilletourism.com/",
            "position": 8
        },
        {
            "Q": "Dans quelle forêt de l'Oise a été signé l'armistice du 11 novembre 1918 mettant fin aux combats de la Première Guerre mondiale ?",
            "R": "Dans la forêt de Compiègne, dans la clairière de Rethondes.",
            "source": "https://www.cheminsdememoire.gouv.fr/fr/revue/1918-sortir-de-la-guerre",
            "position": 9
        },
        {
            "Q": "Quelle ordonnance royale, signée en 1539 au château de Villers-Cotterêts par François Ier, a notamment imposé l'usage du français dans les actes juridiques et administratifs ?",
            "R": "L'ordonnance de Villers-Cotterêts.",
            "source": "https://www.cite-langue-francaise.fr/",
            "position": 10
        },
        {
            "Q": "Quelle est la capitale régionale des Hauts-de-France ?",
            "R": "Lille",
            "source": "https://www.hauts-de-france.gouv.fr/region-et-institutions/portrait-de-la-region",
            "position": 1
        },
        {
            "Q": "Combien de départements composent la région des Hauts-de-France ?",
            "R": "5 départements : le Nord, le Pas-de-Calais, la Somme, l'Oise et l'Aisne.",
            "source": "https://www.hauts-de-france.gouv.fr/region-et-institutions/portrait-de-la-region/chiffres-cles/chiffres-cles-de-la-region-hauts-de-france",
            "position": 2
        },
        {
            "Q": "Quelle spécialité fromagère célèbre est fabriquée dans l'Avesnois ?",
            "R": "Le Maroilles",
            "source": "https://www.fromages-aop.com/",
            "position": 3
        },
        {
            "Q": "Dans quelle ville se déroule la célèbre Braderie qui attire des visiteurs venus de toute la France et de l'étranger ?",
            "R": "À Lille",
            "source": "https://www.lilletourism.com/",
            "position": 4
        },
        {
            "Q": "Comment s'appelle la célèbre cathédrale gothique qui possède l'une des plus grandes superficies de cathédrales de France ?",
            "R": "La cathédrale Notre-Dame d'Amiens",
            "source": "https://whc.unesco.org/en/list/162/",
            "position": 5
        },
        {
            "Q": "Quelle ville du Pas-de-Calais accueille le musée du Louvre installé dans une ancienne région minière ?",
            "R": "Lens",
            "source": "https://www.louvrelens.fr/",
            "position": 6
        },
        {
            "Q": "Quel événement festif célèbre la tradition carnavalesque et les marins à Dunkerque ?",
            "R": "Le carnaval de Dunkerque",
            "source": "https://www.dunkerque-tourisme.fr/",
            "position": 7
        },
        {
            "Q": "Dans quelle commune de l'Oise a été signé l'armistice du 11 novembre 1918 ?",
            "R": "À Rethondes, dans la forêt de Compiègne",
            "source": "https://www.musee-armistice-14-18.fr/",
            "position": 8
        },
        {
            "Q": "Quel site industriel et historique des Hauts-de-France est inscrit au patrimoine mondial de l'UNESCO depuis 2012 ?",
            "R": "Le bassin minier du Nord-Pas-de-Calais",
            "source": "https://whc.unesco.org/en/list/1360/",
            "position": 9
        },
        {
            "Q": "Quelle ville des Hauts-de-France est associée à l'ordonnance de 1539 de François Ier qui a imposé l'usage du français dans les actes officiels de justice et d'administration ?",
            "R": "Villers-Cotterêts, dans l'Aisne",
            "source": "https://www.cite-langue-francaise.fr/",
            "position": 10
        }
    ],
    "defis": [
        {
            "Q": "Imite un habitant du Nord qui découvre qu'il fait 20 degrés et sort immédiatement en tee-shirt.",
            "R": "Faire rire les autres joueurs avec son interprétation.",
            "source": "",
            "position": 1
        },
        {
            "Q": "Cite 5 villes des Hauts-de-France en moins de 15 secondes.",
            "R": "Donner 5 villes différentes appartenant à la région.",
            "source": "",
            "position": 2
        },
        {
            "Q": "Imite quelqu'un qui mange une frite brûlante en sortant de la baraque à frites.",
            "R": "Faire deviner la scène aux autres joueurs sans parler.",
            "source": "",
            "position": 3
        },
        {
            "Q": "Trouve 5 spécialités culinaires des Hauts-de-France en moins de 20 secondes.",
            "R": "Citer 5 spécialités régionales différentes.",
            "source": "",
            "position": 4
        },
        {
            "Q": "Fais deviner le carnaval de Dunkerque uniquement avec des gestes.",
            "R": "Les autres joueurs doivent identifier le carnaval de Dunkerque.",
            "source": "",
            "position": 5
        },
        {
            "Q": "Récite une phrase avec un accent ch'ti aussi convaincant que possible.",
            "R": "Faire rire ou convaincre les autres joueurs avec son accent.",
            "source": "",
            "position": 6
        },
        {
            "Q": "Cite les 5 départements des Hauts-de-France et leurs numéros en moins de 30 secondes.",
            "R": "Nord (59), Pas-de-Calais (62), Somme (80), Oise (60) et Aisne (02).",
            "source": "https://www.hauts-de-france.gouv.fr/region-et-institutions/portrait-de-la-region/chiffres-cles/chiffres-cles-de-la-region-hauts-de-france",
            "position": 7
        },
        {
            "Q": "Fais deviner trois expressions ou mots du parler ch'ti sans utiliser les mots eux-mêmes.",
            "R": "Faire trouver trois expressions régionales aux autres joueurs.",
            "source": "",
            "position": 8
        },
        {
            "Q": "Sans regarder Internet, cite dans l'ordre les 5 départements des Hauts-de-France, leurs préfectures et leurs numéros.",
            "R": "Nord : Lille (59) ; Pas-de-Calais : Arras (62) ; Somme : Amiens (80) ; Oise : Beauvais (60) ; Aisne : Laon (02).",
            "source": "https://www.hauts-de-france.gouv.fr/region-et-institutions/portrait-de-la-region/chiffres-cles/chiffres-cles-de-la-region-hauts-de-france",
            "position": 9
        },
        {
            "Q": "Tu as 60 secondes pour raconter l'histoire des Hauts-de-France en intégrant obligatoirement Lille, les mines, les frites, le carnaval de Dunkerque et la Belgique.",
            "R": "Réussir à raconter une histoire cohérente en intégrant les 5 éléments sans dépasser le temps.",
            "source": "",
            "position": 10
        }
    ]
}

Q est la question à poser,  R la réponse, S la source où l'on peut vérifier R que tu proposes,  la position est la difficulté en 1 et 10.

je te donnerai le thème et tu me proposeras les questions/reponses.

les questions/réponses doivent être abordable pour un public d'adulte de 40-50 ans, de formation et d'origine diverses.
