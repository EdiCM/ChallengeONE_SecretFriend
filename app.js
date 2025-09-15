// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let friends = [];

function getFriendName() {
    let friend = document.getElementById("amigo").value; // establezco una variable que conecta a el elemento de datos de entrada de html con el de javascript 
    if(friend  === "" || friend.trim() === "") { // si esta vacio, muestra una alerta de error
    alert("El valor no es valido. Por favor inserta un nombre.");
    } else {
        friends.push(friend); // si no estaba vacia, metela a tu lista
    }
    cleanBox(); // limpia el campo de entrada despues de cada cosa que metas
    showFriends();
}

function showFriends() { // muestro a todo lo que he agregado
    let myHTMLList = document.getElementById("listaAmigos"); // obtengo mi elemento lista de html, lo que conectare a mi lista de javascript
    myHTMLList.innerHTML = ""; // la limpio o reinicio, para que no se concatene cada vez que la llamo
    for (let i = 0; i < friends.length; i++) { // recorro mi arreglo de amigos de js
        let elementOfMyList = document.createElement("li"); // creo un elemento de mi lista, un elemento nuevo, una etiqueta li 
        elementOfMyList.textContent = friends[i]; // le asigno el valor de mi amigo actual a ese nuevo elemento lista
        myHTMLList.appendChild(elementOfMyList); // agrego eso, a mi lista de html para que se muestre despues todo
    }
}

function sortSecretFriend() {
    let secretFriendIndex = document.getElementById("resultado"); // asignamos el elemento html resultado a esta variable del amigo secreto
    if(friends.length === 0) { // si no hay nada en mi lista no puedo sortear
        alert("No has insertado amigos para sortear."); // no tengo ningun amigo en mi lista
    } else { // si si hay, saco un elemento random
        secretFriendIndex.textContent = friends[Math.floor(Math.random() * friends.length)]; //se lo asigno 
    }
}

function cleanBox() {
    return document.querySelector("#amigo").value = "";
}