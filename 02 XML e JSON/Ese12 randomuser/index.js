"use strict"

// table
const opts = document.querySelectorAll("#optWrapper input")
const table = document.querySelector(".list")
const tbody = table.querySelector("tbody")
// details
const details = document.getElementById("details")
const navBtns = document.querySelectorAll("#navButtons input")
const navLabel = document.getElementById("navLabel")
// utility buttons
const utilityBtns = document.querySelectorAll("#utilityButtons input")
// addNew
const modal = document.getElementById('addNewModal');


// Events
opts[0].addEventListener("click", displayData)
opts[1].addEventListener("click", displayData)
navBtns.forEach(function (button) {
	button.addEventListener("click", naviga)
})
utilityBtns[0].addEventListener("click", eliminaPerNazione)
utilityBtns[1].addEventListener("click", ordina)
utilityBtns[2].addEventListener("click", salva)
utilityBtns[3].addEventListener("click", addNew)


// Dati filtrati
let filteredData
let currentIndex = 0


// Avvio
let people = loadData();
displayData()


function loadData() {
	let peopleString = localStorage.getItem("people");
	if (!peopleString)
		peopleString = peopleStorage
	return JSON.parse(peopleString)
}


function displayData() {
	tbody.innerHTML = ""

	// const gender = opts.querySelector(":checked").value - NOK
	const gender = optWrapper.querySelector(":checked").value
	console.log(people, gender)

	filteredData = getFilteredData(gender)

	filteredData.forEach(function (person, index) {
		let tr = document.createElement("tr")
		tbody.append(tr);

		let td = document.createElement("td")
		td.textContent = getName(person.name)
		tr.append(td)

		td = document.createElement("td")
		td.textContent = person.location.city
		tr.append(td)

		td = document.createElement("td")
		td.textContent = person.location.state
		tr.append(td)

		td = document.createElement("td")
		td.textContent = person.nat
		tr.append(td)

		td = document.createElement("td")
		td.classList.add("icon", "lens")
		td.addEventListener("click", function () {
			currentIndex = index
			showDetails(person)
		})
		tr.append(td)

		td = document.createElement("td")
		td.classList.add("icon", "trash")
		td.addEventListener("click", function () {
			removePerson(person)
		})
		tr.append(td)
	});
	detailsContainer.style.display = "none"
}

function getFilteredData(gender) {
	filteredData = []
	people.forEach(function (person) {
		if (person.gender == gender) {
			filteredData.push(person)
		}
	})
	return filteredData
}

function getName(personName) {
	return `${personName.first} ${personName.last}`
}

function showDetails(person) {
	detailsContainer.style.display = ""
	details.innerHTML = ""
	let p = document.createElement("p")
	p.textContent = person.email
	details.append(p)
	let img = document.createElement("img")
	img.src = person.picture.large
	details.append(img)
	p = document.createElement("p")
	p.textContent = person.cell
	details.append(p)

	navLabel.textContent = `${currentIndex + 1}/${filteredData.length}`
}

function naviga() {
	switch (this.value) {
		case "Primo":
			currentIndex = 0
			break;
		case "Indietro":
			if (currentIndex > 0)
				currentIndex--
			break;
		case "Avanti":
			if (currentIndex < filteredData.length - 1)
				currentIndex++
			break;
		case "Ultimo":
			currentIndex = filteredData.length - 1
			break;
		default:
			break;
	}
	showDetails(filteredData[currentIndex])
}

function removePerson(person) {
	// person non va cancellato da filteredData, ma da people
	let index = people.indexOf(person)
	people.splice(index, 1)
	alert(getName(person.name) + " rimosso correttamente")
	displayData()
}

function eliminaPerNazione(){
	const nazione = prompt("Inserire una nazione").toUpperCase()
	let length1 = people.length
	people = people.filter(function(person){
		return person.nat != nazione
	})
	let length2 = people.length
	if(length1 == length2)
		alert("Non ci sono persone appartenenti alla nazione " + nazione)
	else{
		alert(`Eliminate correttamente ${length1-length2} persone`)
		displayData()
		console.log(length2)
		if (length2==0)
			utilityBtns[0].disabled=true
	}	
}

function ordina(){

}

function salva(){

}

function addNew(){

}