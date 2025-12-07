// Uppgift 4 -------------------------------

// Variabel 1 – Checkboxen (getElementById)
const checkbox = document.getElementById("divStyle");

// Variabel 2 – Alla textfält (getElementsByClassName)
const textFields = document.getElementsByClassName("textfield");

// Variabel 3 – Knappen (querySelector)
const removeButton = document.querySelector("#removeBtn");

// Variabel 4 – Div-elementet (querySelectorAll)
const outputBox = document.querySelectorAll("#outputBox")[0];


// Uppgift 5 -------------------------------

function handleTextInput(e) {

    // 1. Skriv ut target i konsolen
    console.log("Event från:", e.target);

    // 2. Hämta name-attributet
    const fieldName = e.target.name;

    // 3. Om det är content-fältet...
    if (fieldName === "content") {
        // lägger värdet i div-elementet
        outputBox.innerHTML = e.target.value;
    }
}


// Uppgift 6 -------------------------------

// 1. Eventlyssnare för checkboxen
checkbox.addEventListener("change", function () {

    // Hämta värdet från första textfältet (color)
    const colorValue = textFields[0].value;

    // Ändra bakgrundsfärg på div-elementet
    outputBox.style.backgroundColor = colorValue;
});


// 2. Eventlyssnare för alla textfält
for (let i = 0; i < textFields.length; i++) {
    textFields[i].addEventListener("input", handleTextInput);
}


// 3. Eventlyssnare för knappen
removeButton.addEventListener("click", function () {
    outputBox.remove(); 
});
