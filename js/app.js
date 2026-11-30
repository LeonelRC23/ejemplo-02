let cards = [
    {
        name: "Roco",
        description: "Roco es un perro muy jugueton y mezquino con sus trapos",
        image: '/Images/dog-1406295_960_720.jpg'
    },
    {
        name: "Chispa",
        description: "Chispa es un perro muy grande y jugueton, le gusta saltar",
        image: '/Images/dog-1406295_960_720.jpg'
    },
    {
        name: "Chapita",
        description: "Chapita es un perro muy pequeño y tranquilo, le gusta dormir la siesta",
        image: '/Images/dog-1406295_960_720.jpg'
    }
]

let cardsContainer = document.getElementById("cards-container");
cardsContainer.innerHTML = cards.map(card => `
                    <div class="col-md-4 mb-4">
                    <div class="card">
                        <img src="${card.image}" class="card-img-top" alt="...">
                        <div class="card-body">
                            <h5 class="card-title">${card.name}</h5>
                            <p class="card-text">${card.description}</p>
                            <a href="#" class="btn btn-primary">Boton</a>
                        </div>
                    </div>
                </div>
`);
