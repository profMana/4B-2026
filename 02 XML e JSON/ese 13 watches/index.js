"use strict";

const table = document.getElementsByTagName("table")[0]	
const tbody = table.querySelector("tbody")

const gender = document.querySelector(".gender")
const lstGender = gender.querySelector("select")

const btnInserisci = document.getElementsByClassName(".inserisci")[0]


// avvio
let watches = datiIniziali
creaTabella()

function creaTabella(){
    tbody.innerHTML=""
    for (const item of watches){
        const gender = item gender
        const models = item.model 
        for (const model of models){
            const code = model.code
            const pride = model.price
            cons watches = mode.watches
        }


        // visualizza(gender, code, price, color, img)
    }
}

