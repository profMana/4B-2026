'use strict'

// pointers
const listView = document.getElementById("list-view");
const divNbooks = listView.querySelector(".nBooks")
const tBody = listView.querySelector("tbody");

const detailsView = document.getElementById("details-view");
const details = detailsView.querySelector(".details")
const pageLabel = detailsView.querySelector("span")

const addView = document.getElementById("add-view");
const btnAdd = addView.querySelector(".button")
 

// voci della navbar superiore
const headerButtons = document.getElementsByClassName("headerBtn")
const btnListView = headerButtons[0]
const btnDetailsView = headerButtons[1]
const btnAddView = headerButtons[2]
const btnSave = headerButtons[3]

// pulsanti di navigazione dei dettagli
const navButtons = detailsView.querySelectorAll("button")
const btnPrimo = navButtons[0]
const btnIndietro = navButtons[1]
const btnAvanti = navButtons[2]
const btnUltimo = navButtons[3]
const btnElimina = navButtons[4]

let id, titolo, categoria, lingua, autori, anno, prezzo
let detailIndex = 0

// caricamento del bookstore
let xmlBookstore = localStorage.getItem("bookstore")
if (!xmlBookstore)
    xmlBookstore = datiIniziali
// console.log(xmlBookstore)
const parser = new DOMParser()
const xmlDoc = parser.parseFromString(xmlBookstore, "text/xml")
const xmlRoot = xmlDoc.firstElementChild

// Listener di evento
// pulsanti della toolbar
btnListView.addEventListener("click", showList)
btnDetailsView.addEventListener("click", showDetails)
btnAddView.addEventListener("click", showAdd)
// pulsanti di navigazione dei dettagli
for (const btn of navButtons)
    btn.addEventListener("click", navigaDettagli)


// AVVIO : carichiamo i libri
showList()

function showList() {
    reset()
    listView.style.display = ""
    btnListView.classList.add("active")
    loadBooks()
}

function showDetails() {
    reset()
    detailsView.style.display = ""
    btnDetailsView.classList.add("active")
    loadDetails()
}

function showAdd() {
    reset()
    addView.style.display = ""
    btnAddView.classList.add("active")
}

function reset() {
    for (const div of container.children) {
        div.style.display = "none"
    }
    for (const btn of headerButtons) {
        btn.classList.remove("active")
    }
}

 /* ************************************ */

function loadBooks() {
    tBody.innerHTML = ""
    for (const book of xmlRoot.children) {
        readFields(book)

        let tr = document.createElement("tr")
        tBody.append(tr)

        let td = document.createElement("td")
        td.textContent = id
        tr.append(td)

        td = document.createElement("td")
        td.textContent = titolo
        tr.append(td)

        td = document.createElement("td")
        td.textContent = categoria
        tr.append(td)

        td = document.createElement("td")
        td.textContent = lingua
        tr.append(td)

        td = document.createElement("td")
        td.textContent = autori
        tr.append(td)

        td = document.createElement("td")
        td.textContent = anno
        tr.append(td)

        td = document.createElement("td")
        td.textContent = prezzo
        tr.append(td)

        td = document.createElement("td")
        let btn = document.createElement("button")
        btn.textContent = "Delete"
        td.append(btn)
        tr.append(td)
        btn.addEventListener("click", function(){
            deleteBook(book)
            showList()
        })
    }
}

function loadDetails() {
    details.innerHTML = ""
    if (xmlRoot.children.length > 0) {
        const book = xmlRoot.children[detailIndex]
        readFields(book)
        createDetailLine("Id", id)
        createDetailLine("Titolo", titolo)
        createDetailLine("Categoria", categoria)
        createDetailLine("Lingua", lingua)
        createDetailLine("Autori", autori)
        createDetailLine("Anno", anno)
        createDetailLine("Prezzo", prezzo)
        abilitaPulsanti(true)
        pageLabel.textContent = (detailIndex + 1) + "/" + xmlRoot.children.length
    }
    else{
        abilitaPulsanti(false)
        pageLabel.textContent = "/"
    }
}

function createDetailLine(key, value) {
    let lbl = document.createElement("label")
    lbl.textContent = key +  ": "
    // details.append(lbl)
    let p = document.createElement("p")
    p.textContent = value,
    details.append(lbl, p)
}

function readFields(book) {
    id = book.getElementsByTagName("id")[0].textContent
    titolo = book.querySelector("title").textContent
    categoria = book.getAttribute("category") || ""
    // categoria = book.category // ERRORE: in XML si possono usare solo attributi statici
    lingua = book.querySelector("title").getAttribute("lang") || ""
    autori = ""
    for (const author of book.getElementsByTagName("author")) {
        autori += author.textContent + " - "
    }
    autori = autori.substring(0, autori.length - 3)
    anno = book.getElementsByTagName("year")[0]?.textContent || ""
    prezzo = book.querySelector("price")?.textContent || ""
    console.log(id, titolo, categoria, lingua, autori, anno, prezzo)
}

function navigaDettagli(){
    switch(this.textContent){
        case "Primo":
            detailIndex=0
            break;
        case btnIndietro.textContent :
            if(detailIndex>0)
                detailIndex--
            break;
        case btnAvanti.textContent :
            // se length è 10, gli indici vanno da 0 a 9 per cui l'ultimo è il 9
            if(detailIndex < xmlRoot.children.length -1 )
                detailIndex++
            break;
        case btnUltimo.textContent :
            detailIndex=xmlRoot.children.length -1 
            break;
        case btnElimina.textContent :
            deleteBook(xmlRoot.children[detailIndex])
            break;
    }
    loadDetails()
}

function deleteBook(book){
    book.remove()
    detailIndex = 0
}

function abilitaPulsanti(enabled){
    for (const btn of navButtons){
        btn.disabled = !enabled
    }
}

btnAdd.addEventListener("click", function(){
    const book = xmlDoc.createElement("book")
    book.setAttribute("category", txtCategoria.value)
    xmlRoot.append(book)

    const id = xmlDoc.createElement("id")
    id.textContent = txtId.value
    book.append(id)

    const title = xmlDoc.createElement("title")
    title.textContent = txtTitolo.value
    title.setAttribute("lang", txtLingua.value)
    book.append(title)
    
    const authorsString =  txtAutori.value
    const authors = authorsString.split(" - ")
    for (const author of authors ){
        const authorTag = xmlDoc.createElement("author")
        authorTag.textContent = author
        book.append(authorTag)
    }

    const year = xmlDoc.createElement("year")
    year.textContent = txtAnno.value
    book.append(year)

    const price = xmlDoc.createElement("price")
    price.textContent = txtPrezzo.value
    book.append(price)

    showList()
})

btnSave.addEventListener("click", function(){
    const serializer = new XMLSerializer()
    const xmlBookstore = serializer.serializeToString(xmlDoc)
    localStorage.setItem("bookstore", xmlBookstore)
    alert("Dati Salvati correttamente")
})