class Person { 
    constructor(name, firstname) {
        this.name = name;
        this.firstname = firstname;
    }
    sayMyName() {
        console.log('my name is: '+this.firstname+' '+this.name);
    }
}
var seb = new Person('Gastogne', 'Sébastien');

class Player extends Person {
    #container;
    
    constructor(name, firstname, birthDate, biography, image, container = document.getElementById('players')){
        super(name, firstname);
        this.birthDate = birthDate;
        this.biography = biography;
        this.image = image;
        this.#container = container;
    }
    
    add(){
        var card = document.createElement('div');
        card.className = "player-card";
        card.innerHTML = `
        <div class="content">
            <div class="front">
                <h2>${this.firstname} ${this.name}</h2>
                <img src="${this.image}" alt="${this.firstname} ${this.name}">
            </div>
            <div class="back">
                <p class="birthdate">Né(e) le : ${this.birthDate}</p>
                <p>${this.biography}</p>
            </div>
        </div>
        `;
        var removebtn = document.createElement('button');
        removebtn.innerHTML = `
            <p>Retirer la card</p>
            `;
        removebtn.addEventListener('click', () => {
            if (card.parentNode) card.parentNode.removeChild(card);
        });
        card.appendChild(removebtn);
        this.#container.appendChild(card);
    }
    
    remove(){
        this.#container.innerHTML = '';
    }
}

/*
var messi = new Player('Messi', 'Lionel', '24/06/1987', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec a diam lectus. Sed sit amet ipsum mauris. Maecenas congue ligula ac quam viverra nec consectetur ante hendrerit. Donec et mollis dolor.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Lionel_Messi_20180626.jpg/220px-Lionel_Messi_20180626.jpg');
messi.add();
var messi = new Player('Messi', 'Lionel', '24/06/1987', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec a diam lectus. Sed sit amet ipsum mauris. Maecenas congue ligula ac quam viverra nec consectetur ante hendrerit. Donec et mollis dolor.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Lionel_Messi_20180626.jpg/220px-Lionel_Messi_20180626.jpg');
messi.add();
var messi = new Player('Messi', 'Lionel', '24/06/1987', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec a diam lectus. Sed sit amet ipsum mauris. Maecenas congue ligula ac quam viverra nec consectetur ante hendrerit. Donec et mollis dolor.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Lionel_Messi_20180626.jpg/220px-Lionel_Messi_20180626.jpg');
messi.add();
var messi = new Player('Messi', 'Lionel', '24/06/1987', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec a diam lectus. Sed sit amet ipsum mauris. Maecenas congue ligula ac quam viverra nec consectetur ante hendrerit. Donec et mollis dolor.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Lionel_Messi_20180626.jpg/220px-Lionel_Messi_20180626.jpg');
messi.add();
*/

class Pokemon { 
    constructor(id, name) {
        this.id = id;
        this.name = name;
    }
    sayMyName() {
        console.log('my pokemon is: '+this.id+' : '+this.name);
    }
}
var seb = new Pokemon('000', 'Victini');

class Pokemons extends Pokemon {
    #container;
    
    constructor(id, name, type, date, description, image, container = document.getElementById('pokemons')){
        super(id, name);
        this.type = type;
        this.date = date;
        this.description = description;
        this.image = image;
        this.#container = container;
    }
    
    add(){
        var card = document.createElement('div');
        card.className = "pokemon-card";
        card.innerHTML = `
        <div class="content">
            <div class="front">
                <h2>${this.id} : ${this.name}</h2>
                <img src="${this.image}" alt="${this.id} : ${this.name}">
            </div>
            <div class="back">
                <p class="birthdate">Types : ${this.type}</p>
                <p class="birthdate">Attrapé le : ${this.date}</p>
                <p>${this.description}</p>
            </div>
        </div>
        `;
        var removebtn = document.createElement('button');
        removebtn.innerHTML = `
            <h3>Retirer la card</h3>
            `;
        removebtn.addEventListener('click', () => {
            if (card.parentNode) card.parentNode.removeChild(card);
        });
        card.querySelector('.back').appendChild(removebtn);
        this.#container.appendChild(card);
    }
    
    remove(){
        this.#container.innerHTML = '';
    }
}