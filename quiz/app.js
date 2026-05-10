let question = [
    {texte: `en quel année l'album ipseité de damso est t'elle sorti ?` , choix : [`2016`,`2017`,`2015`], bonne : 1 },
    {texte: ` combien d'album damso a t'il sorti ?` , choix : [`7`,`8`,`6`], bonne : 2 },
    {texte: ` combien de projet a t'il sorti ?` , choix : [`7`,`8`,`10`], bonne : 1 },
    {texte: ` quel est le premier projet de damso ?` , choix : [`salle d'attente `,`vieux son `,`batterie faible`], bonne : 0 },
    {texte: ` de quel collectif damso faisait t'il parti ?` , choix : [`LTF`,`OPG`,`92I`], bonne : 1 },
    {texte: "Quel est le vrai prénom de Damso ?", choix: ["William", "Julien", "David"], bonne: 0},
    {texte: "Quel album contient le titre NMI ?", choix: ["Ipséité", "Lithopédion", "QALF"], bonne: 1},
    {texte: "En quelle année sort l'album QALF ?", choix: ["2019", "2020", "2021"], bonne: 1},
    {texte: "Quel est le dernier album studio de Damso ?", choix: ["QALF infinity", "j'ai menti", "BĒYĀH"], bonne: 2},
    {texte: "Dans quelle ville Damso a grandi ?", choix: ["Bruxelles", "Paris", "Lyon"], bonne: 0},
]

let index = 0
let score = 0
let arepondu = false

const zone1 = document.getElementById('zone1')
const compteur = document.getElementById('compteur')
const question_texte = document.getElementById('question')
const zone2 = document.getElementById('zone2')
const suivant = document.getElementById('suivant')

function affichequestion (){
 arepondu = false
 zone2.innerHTML = ' '

 const quest = question[index]
 compteur.textContent = 'Question ' + (index + 1) +  '/' + question.length
 question_texte.textContent = quest.texte

 for(let i = 0 ; i<quest.choix.length ; i++){
    const btn = document.createElement('button')
    btn.textContent = quest.choix[i]
    btn.onclick=verifireponse
    btn.setAttribute('rang', i)
    zone2.appendChild(btn)
 }
}

function verifireponse(e){
    if(arepondu) return 
    arepondu = true

    const choix = parseInt(e.target.getAttribute('rang'))
    const bonne = question[index].bonne
    const boutton = zone2.querySelectorAll('button')

    boutton.forEach(function(b,i){
        if(i === bonne){
            b.style.backgroundColor = 'green'
            b.style.color = 'white'
        }
        else if(i === choix){
            b.style.backgroundColor = 'red'
            b.style.color = 'white'
        }
    })

    if (choix === bonne){
        score = score + 1
    }
}

suivant.onclick = function(){
    if(!arepondu) return

    index++

    if(index < question.length){
        affichequestion()
    }
    else{
        compteur.innerHTML = ' '
        question_texte.innerHTML = ' '
        suivant.style.display= "none"
        zone2.textContent = "score" + score + "/" + question.length

        if(score === question.length){
             zone2.innerHTML = "Score : " + score + "/10 <br> <br> BRAVO TU ES UN VRAI FAN DE DAMSO "
            }
        else{
            zone2.innerHTML = "Score : " + score + "/10 <br> <br> NON T'EST UN IMPOSTEUR "
             }
        }
    
}

affichequestion()