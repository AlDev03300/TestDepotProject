const objets = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'];


const objetDoubles = objets.concat(objets); // Concat permet de doubler le tableau 

function shuffle(array){
    for(let i = array.length - 1 ; i > 0; i--){
        const j = Math.floor(Math.random() * (i+1));
        [array[i] , array[j]] = [array[j] , array[i]]
    }
}

shuffle(objetDoubles);

const memoryGame = document.getElementById('memory-game'); 

objetDoubles.forEach(objet => {
    const card = document.createElement('div')
    card.classList.add('card')
    card.dataset.card = objet
    card.addEventListener('click',  handleCardClick)

    const cardInner = document.createElement('div')
    cardInner.textContent = objet
    cardInner.classList.add('card-inner')

    card.appendChild(cardInner)
    memoryGame.appendChild(card)
})

// Ici 'objet' = une lettre ; Cela permet d'affilier une lettre du tableau a une carte et de les afficher dans le navigateur

// LOGIQUE DU JEU

let selectCards = []; // Cartes selectionnés par le joueur

let attemps = 0; // Le nombre d'essai du joueur ; par defaut 0.

function handleCardClick(){
    if(selectCards.length < 2 && !this.classList.contains('flipped')){
        this.classList.add("flipped")
        selectCards.push(this)

        if(selectCards.length === 2){
            setTimeout(() => {
                const [firstCard, secondCard] = selectCards
                if(firstCard.dataset.card === secondCard.dataset.card){
                    firstCard.classList.add('matched')
                    secondCard.classList.add('matched')
                    checkWin()
                }else{
                    firstCard.classList.remove('flipped')
                    secondCard.classList.remove('flipped')
                }
                selectCards = []
        attemps++
        document.getElementById('attempts').textContent = "Nombre de tentatives : " + attemps
            }, 1000)
        }
        
    }
    
}

// Fonction pour message de fin de partie

function checkWin(){
    const matchedCards = document.querySelectorAll('.matched') // La variable contient les cartes identiques trouvé par le joueur

    if(matchedCards.length === objets.length * 2 ){
        document.getElementById('message').textContent = 'Félicitation ! Vous avez gagné !'
    }
}
