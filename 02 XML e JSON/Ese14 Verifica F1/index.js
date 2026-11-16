"use strict";

let scuderie = {}

const tbody = document.getElementsByTagName("tbody")[0]
const btnTutti = divPiloti.querySelector("button")

loadData()

caricaListBox()
caricaNazioni()
caricaPiloti()

function loadData() {
    let aus = localStorage.getItem("F1")
    if (!aus) {
        aus = database
    }
    scuderie = JSON.parse(aus)
}

function caricaListBox() {
    const keys = Object.keys(scuderie)
    keys.sort()
    for (const key of keys) {
        let opt = document.createElement("option")
        opt.textContent = key
        lstScuderie.append(opt)
    }
    lstScuderie.selectedIndex = -1
    lstScuderie.addEventListener("change", function () {
        for (const chk of divNazioni.querySelectorAll("input[type=checkbox]")) { chk.checked = false }
        caricaPiloti()
    })
}

function caricaNazioni() {
    const nazioni = new Set()
    for (const key in scuderie) {
        const scuderia = scuderie[key];
        for (const pilota of scuderia.piloti) {
            nazioni.add(pilota.nazione)
        }
    }
    const nazioniOrdinate = Array.from(nazioni).sort()
    nazioniOrdinate.forEach(function (nazione) {
        let inp = document.createElement("input")
        inp.type = "checkbox"
        inp.value = nazione
        inp.addEventListener("change", function () {
            lstScuderie.selectedIndex = -1
            caricaPiloti()
        })
        divNazioni.append(inp);
        let span = document.createElement("span")
        span.textContent = nazione
        divNazioni.append(span)
        divNazioni.append(document.createElement("br"))
    });
}

function caricaPiloti() {
    tbody.innerHTML = ""
    let scuderiaSelezionata = lstScuderie.value
    let nazioniSelezionateChks = Array.from(divNazioni.querySelectorAll("input[type=checkbox]:checked"))
    let nazioniSelezionate = nazioniSelezionateChks.map(function (chk) { return chk.value })
    console.log(nazioniSelezionate)
    for (const key in scuderie) {
        if (!scuderiaSelezionata || scuderiaSelezionata == key) {
            const item = scuderie[key];
            for (const pilota of item.piloti) {
				if(nazioniSelezionate.length==0 ||  nazioniSelezionate.includes(pilota.nazione)) {
					let num = pilota.numero
					let nome = pilota.nome
					let nazione = pilota.nazione
					let scuderia = key
					creaRigaTabella(num, nome, nazione, scuderia)
				}
            }
        }
    }
}

function creaRigaTabella(...params) {
    let tr = document.createElement("tr")
    tbody.append(tr)
    for (let i = 0; i < params.length; i++) {
        let td = document.createElement("td")
        if (i == 1) {
            let span = document.createElement("span")
            span.textContent = params[i]
            td.append(span)
            span.addEventListener("click", function(){
                // visualizzaDettagli(nomeScuderia, nomePilota)
                visualizzaDettagli(params[3], params[1])
            })
        }
        else {
            td.textContent = params[i]
        }
        tr.append(td)
    }
}

// Gestione TUTTI
btnTutti.addEventListener("click", function(){
    lstScuderie.selectedIndex=-1
    const chks = divNazioni.querySelectorAll("input[type=checkbox]:checked")
    for (const chk of chks){
        chk.checked=false
    }
    caricaPiloti()
})


// Dettagli
function visualizzaDettagli(nomeScuderia, nomePilota){
    const scuderia = scuderie[nomeScuderia]
    const pilota = scuderia.piloti.find(function(pilota){
        // ritorna il primo pilota che soddisfa la condizione indicata
        return pilota.nome == nomePilota
    })
    divDettagli.innerHTML=""
    divDettagli.style.display="flex"

    // immagine
    const img = document.createElement("img")
    divDettagli.append(img)
    img.src=`./img/${pilota.nome}.jpg`
    img.onerror = function(){
        img.src="./img/user.png"
    }


    const div = document.createElement("div")
    divDettagli.append(div)

    let p = document.createElement("p")
    div.append(p)
    p.innerHTML = `<b>${pilota.numero}-${pilota.nome}</b>`

    p = document.createElement("p")
    div.append(p)

}


