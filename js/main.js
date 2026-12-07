"use strict";
/*
 * Laboration 5 - Studentkortsgenerator
 * Namn: DITT NAMN
 */

// Hämta element från DOM
const form = document.querySelector("#studentform");
const clearButton = document.querySelector("#clear");

const fullnameInput = document.querySelector("#fullname");
const emailInput = document.querySelector("#email");
const phoneInput = document.querySelector("#phone");
const fontSelect = document.querySelector("#font");

const previewFullname = document.querySelector("#previewfullname");
const previewEmail = document.querySelector("#previewemail");
const previewPhone = document.querySelector("#previewphone");

const errorList = document.querySelector("#errorlist");
const historySection = document.querySelector("#history");
const deleteHistoryButton = document.querySelector("#delete");

const card = document.querySelector(".card");

form.addEventListener("submit", onSubmit);
clearButton.addEventListener("click", clearForm);
deleteHistoryButton.addEventListener("click", deleteHistory);

// Array som används för felmeddelanden
let errors = [];


// Array som innehåller sparade studentkort
let history = [];

/**
 * Validerar formulärets inmatning.
 * @returns {boolean}
 */
function onSubmit(event) {
    event.preventDefault();

    fullnameInput.style.border = "1px solid #ccc";
    emailInput.style.border = "1px solid #ccc";
    phoneInput.style.border = "1px solid #ccc";

    //Värden från formuläret
    const fullname = fullnameInput.value.trim();
    const email = emailInput.value.trim();
    const phone = phoneInput.value.trim();

    // Kontrollera formulärets obligatoriska fält
    if(!validateForm(fullname, email, phone)){
        displayErrors();
    } else{
        /*saveHistory(fullname, email, phone, fontSelect.value);*/ //Ta bort
        createStudentCard();
        clearForm();
    }
}    

function validateForm(fullname, email, phone) {
     errors = [];
     errorList.innerHTML = "";

     let validate = true;

    // Visa eventuella felmeddelanden
    if (fullname === "") {
        errors.push("Fullständigt namn är obligatoriskt");
        fullnameInput.style.border = "2px solid red";
        validate = false;
    }

    if (email === "") {
        errors.push("E-postadress är obligatorisk");
        emailInput.style.border = "2px solid red";
        validate = false;
    }

    if (!email.includes ("@")) {
        errors.push ("Ange en giltig e-postadress");
        emailInput.style.border = "2px solid red";
        validate = false;
    }

    if (phone === "") {
        errors.push("Telefonnummer är obligatoriskt");
        phoneInput.style.border = "2px solid red";
        validate = false;
    }
 
    // Returnera resultatet (true eller false) av valideringen
        return validate;
}


/**
 * Visar felmeddelanden på sidan.
 */
function displayErrors() {
    // Rensa tidigare felmeddelanden
    // Skriv ut aktuella felmeddelanden till DOM
         if(errors.length > 0) {
            for(let i=0; i < errors.length; i++) {
            const li = document.createElement("li");
            li.innerHTML = errors[i];

            errorList.appendChild(li);
            } 
        }
}
    



/**
 * Skapar ett studentkort och visar det på sidan.
 */
function createStudentCard() {
    // Hämta information från formuläret
    const fullname = fullnameInput.value.trim();
    const email = emailInput.value.trim ();
    const phone = phoneInput.value.trim ();
    const font = fontSelect.value;

    // Uppdatera studentkortet
    previewFullname.textContent = fullname;
    previewEmail.textContent = email;
    previewPhone.textContent = phone

    card.style.fontFamily = font;

    // Lägg till studentkortet i historiken
        const student = {
        fullname: fullname,
        email: email,
        phone: phone,
        font: font,
    };

    history.push(student);

    // Spara och uppdatera historiken

    saveHistory(fullname, email, phone, font);
}


/**
 * Sparar historiken i localStorage.
 */
function saveHistory(fullname, email, phone, font) {
    // Spara history i localStorage
    const user = {
        fullname: fullname,
        email: email,
        phone: phone,
        font: font
    };

    
    //Användare hämtas från localStorage
    const localStorageData = localStorage.getItem("users");

    let users = JSON.parse(localStorageData);

    if (users === null) {
        users = [];
    } 
    users.push(user);

    const usersJSON = JSON.stringify(users);

    localStorage.setItem("users", usersJSON);

    loadHistory();
}


/**
 * Läser in tidigare historik från localStorage.
 */

function loadHistory() {
      //Användare hämtas från localStorage
    const localStorageData = localStorage.getItem("users");

    // Hämta senaste data från localStorage
    let users = JSON.parse(localStorageData);

    // Uppdatera history
    if (users === null) {
        return;
    }

    history = users;

    renderHistory();

//  loopa igenom och skapa en sektion för varje studentkort i historiken.
    for (let i = 0; i < users.length; i++) {
        const historySectionEl = document.createElement("section");

        const pHistory= document.createElement("p");
        pHistory.innerHTML = `Namn: ${users[i].fullname} 
        <br>
        E-post: ${users[i].email}
        <br>
        Telefon: ${users[i].phone}
        <br>
        Typsnitt: ${users[i].font}`;
        
        historySectionEl.appendChild(pHistory);
        historySection.appendChild(historySectionEl);
    }
}


/**
 * Visar historiken på sidan.
 */
function renderHistory() {
    // Rensa tidigare visad historik
    historySection.innerHTML ="";
    // Skriv ut innehållet i history till DOM
}

/**
 * Rensar formulär, aktuellt studentkort och felmeddelanden.
 */
function clearForm() { 
    // Återställ formulär och studentkort
    fullnameInput.value = "";
    emailInput.value = "";
    phoneInput.value = "";  
    // Rensa eventuella felmeddelanden
}


/**
 * Raderar hela historiken.
 */
function deleteHistory() {
    // Radera sparad historik
    localStorage.removeItem ("users");
    localStorage.removeItem ("user");
    localStorage.removeItem ("history"); 
    
    history = []; //raderar JS-arrayen

    historySection.innerHTML =""; //raderar listan från HTML från webbsidan

    // Uppdatera history och visningen på sidan
}


// Eventlyssnare

// När formuläret skickas:
// - validera inmatningen
// - skapa studentkort om valideringen lyckas


// När användaren klickar på "Rensa"


// När användaren klickar på "Radera historik"


// När sidan laddas:
// - läs in och visa eventuell tidigare historik