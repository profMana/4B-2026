"use strict"

//Variabili
let calciatore = $("#calciatore");
let palla = $("#palla");

let btnEntra=$("#btnEntra")
let btnEsci = $("#btnEsci")
let btnVisualizzaPalla = $("#btnVisualizzaPalla")
let btnNascondiPalla = $("#btnNascondiPalla")
let btnTira = $("#btnTira")
let btnRosso = $("#btnRosso")
let btnBianco = $("#btnBianco")

//Codice
Inizializza()

btnEntra.on("click", function() {
    $(this).hide()
    calciatore.show(2000, function() {
        btnEsci.show()
        Check_Tira()
    })
})

btnEsci.on("click", function() {
    btnEsci.hide()
    calciatore.hide(2000, function() {
        btnEntra.show()
        Check_Tira()
    })
    btnTira.hide()
})

btnVisualizzaPalla.on("click", function() {
    //$(this).hide()
    btnVisualizzaPalla.hide()
    palla.fadeIn(2000, function() {
        btnNascondiPalla.show()
        Check_Tira()
    })
    const pos = {
        "left" : "",
        "top" : "",
        "width" : "",
        "height" : ""
    }
    palla.css(pos)
})

btnNascondiPalla.on("click", function() {
    btnNascondiPalla.hide()
    palla.fadeOut(2000, function() {
        btnVisualizzaPalla.show()
        Check_Tira()
    })
    btnTira.hide()
})

btnRosso.on("click", function() {
    palla.prop("src", "./img/pallaRossa.jpg")
})

btnBianco.on("click", function() {
    palla.prop("src", "./img/palla.jpg")
})

btnTira.on("click", function() {
    //$(this).hide()
    btnTira.hide()
    const pos = {
        "left" : "1025px",
        "top" : "300px",
        "width" : "50px",
        "height" : "50px"
    }
    palla.animate(pos, 1500, function() {
        alert("GOOOOOOOOL!!!")
    })
})

//Funzioni
function Inizializza() {
    calciatore.hide()
    palla.hide()
    btnEsci.hide()
    btnNascondiPalla.hide()
    btnTira.hide()
}

function Check_Tira() {
    if(calciatore.css("display") != "none" && palla.css("display") != "none") {
        btnTira.show()
    }
    else {
        btnTira.hide()
    }
}