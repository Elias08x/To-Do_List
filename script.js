const taskInput = document.getElementById('taskInput');  //henter input-feltet 
const addTaskBtn = document.getElementById('addTaskBtn'); //henter knappen 
const taskList = document.getElementById('taskList'); //henter ul-elementet/listen 

addTaskBtn.addEventListener('click', addTask); //Når brukeren klikker på "Add Task"-knappen, vil funksjonen addTask bli kalt.

function addTask() { //funksjon for å legge til oppgave
    const taskText = taskInput.value.trim(); //Henter teksten som brukeren har skrevet i input-feltet (taskInput.value). .trim() fjerner eventuelle mellomrom i starten og slutten av teksten.
    if (taskText === "") return; //Hvis brukeren ikke har skrevet noe (altså hvis taskText er en tom streng), avslutter funksjonen uten å gjøre noe mer. Dette forhindrer at tomme oppgaver blir lagt til i listen.

    const li = document.createElement('li'); //Oppretter et nytt listeelement (<li>) som skal representere den nye oppgaven i oppgavelisten hver gang add task blir trykket.
    li.textContent = taskText; //Setter teksten i det nye listeelementet til det brukeren skrev inn i input-feltet.

    const removeBtn = document.createElement('button'); //Oppretter en knapp som skal brukes til å fjerne oppgaven fra listen.
    removeBtn.textContent = "Remove"; //Setter teksten på knappen til "Remove".
    removeBtn.className = "removeBtn"; // Bruk class, ikke id
    removeBtn.onclick = function() { //Legger til en klikk-hendelse på knappen. Når knappen klikkes, vil funksjonen inni bli utført.
        taskList.removeChild(li); //Fjerner det tilsvarende listeelementet (li) fra oppgavelisten (taskList) når knappen klikkes.
    };

    li.appendChild(removeBtn); //Legger til fjern-knappen inne i listeelementet (li), slik at knappen vises ved siden av oppgaveteksten.
    taskList.appendChild(li); //Legger til det nye listeelementet (li) til oppgavelisten (taskList), slik at den vises på nettsiden.

    taskInput.value = ""; //Tømmer input-feltet (taskInput) etter at oppgaven er lagt til, slik at brukeren kan skrive inn en ny oppgave uten å måtte slette den gamle først.
}

taskInput.addEventListener('keydown', function(event) { //Legger til en hendelse som lytter etter tastetrykk i input-feltet.
    if (event.key === 'Enter') { //Sjekker om den trykkede tasten er "Enter".
        addTask(); //Hvis "Enter" ble trykket, kalles funksjonen addTask for å legge til oppgaven.
    }
});
