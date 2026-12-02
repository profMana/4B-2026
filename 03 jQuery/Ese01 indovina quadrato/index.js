"use strict"

let quadratoSegreto = null;

/*
let button = $("#btnStart")
console.log(button)
button = $("button")
console.log(button)
button = $(btnStart)
console.log(button)
*/

const boxes = $(".box") 
const msgBox = $("#messaggio")


$("#btnStart").on("click", function(){
    let index = random(0, boxes.length )
    // puntatore JS all'oggetto .box generato casualmente
    quadratoSegreto = boxes[index]
    msgBox.text("Indovina il quadrato giusto")
})

boxes.on("click", function(){
    if(!quadratoSegreto){
         msgBox.text("Prima devi premere il pulsante GIOCA")
         return;
    }
    
    // Eseguo il confronto tramite js
    // .matches non può essere usato perchè accetta solo stringhe
    // if(this.matches(quadratoSegreto)){
    if(this == quadratoSegreto){
       msgBox.text("Bravo hai indovinato")
       $(this).css("border-color", "green")
    }
    else{
        msgBox.text("Sbagliato, Riprova")
        $(this).css("border-color", "red")
               .text("X")
               .off("click")
        // $(this).text("X")
        
    }

    

})




function random(min, max){
    return Math.floor((max-min) * Math.random()) + min;
}