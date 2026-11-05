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
utilityBtns[3].addEventListener("click", function () { modal.showModal() })
btnSalva.addEventListener("click", addNew)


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

function getNameForSort(personName) {
	return `${personName.last} ${personName.first}`
}

function showDetails(person) {
	detailsContainer.style.display = ""
	details.innerHTML = ""
	let p = document.createElement("p")
	p.textContent = person.email
	details.append(p)
	let img = document.createElement("img")
	img.style.maxWidth = "150px"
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

function eliminaPerNazione() {
	const nazione = prompt("Inserire una nazione").toUpperCase()
	let length1 = people.length
	people = people.filter(function (person) {
		return person.nat != nazione
	})
	let length2 = people.length
	if (length1 == length2)
		alert("Non ci sono persone appartenenti alla nazione " + nazione)
	else {
		alert(`Eliminate correttamente ${length1 - length2} persone`)
		displayData()
		console.log(length2)
		if (length2 == 0)
			utilityBtns[0].disabled = true
	}
}

let a_z = true
function ordina() {
	people.sort(function (item1, item2) {
		let n1 = getNameForSort(item1.name)
		let n2 = getNameForSort(item2.name)
		return a_z ? n1.localeCompare(n2) : n2.localeCompare(n1)
	})
	displayData()
	a_z = !a_z
}

function salva() {
	let data = JSON.stringify(people)
	// localStorage.setItem("people", data)
	// localStorage["people"] = data
	localStorage.people = data
	alert("Dati salvati correttamente")
}

function addNew() {
	// controllo validità dati
	let inputData = modal.getElementsByTagName("input")

	// inputData.forEach(function (input) {
	// 	if (input.value.trim() == "") {
	// 		badData = true
	// 		return false // così non funziona perchè il for... each non può essere interrotto
	// 	}
	// })

	for (const input of inputData) {
		if (input.value.trim() == "") {
			alert("Dati incompleti")
			return
		}
	}
	// controllo correttezza male/female
	if (txtGender.value != "male" && txtGender.value != "female") {
		alert("Controllare il genere")
		return
	}

	// salvataggio
	let person = {
		"gender": txtGender.value,
		"name": {
			"title": txtGender.value == "male" ? "mr" : "miss",
			"first": txtFirst.value,
			"last": txtLast.value
		},
		"location": {
			"street": "",
			"city": txtCity.value,
			"state": txtState.value,
			"postcode": 0
		},
		"email": txtEmail.value,
		"login": {
			"username": "",
			"password": "",
			"salt": "",
			"md5": "",
			"sha1": "",
			"sha256": ""
		},
		"dob": "",
		"registered": "",
		"phone": txtPhone.value,
		"cell": txtPhone.value,
		"id": {
			"name": "",
			"value": null
		},
		"picture": {
			"large": "https://media.istockphoto.com/id/1288129985/vector/missing-image-of-a-person-placeholder.jpg",
			"medium": "https://media.istockphoto.com/id/1288129985/vector/missing-image-of-a-person-placeholder.jpg",
			"thumbnail": "https://media.istockphoto.com/id/1288129985/vector/missing-image-of-a-person-placeholder.jpg"
		},
		"nat": txtNat.value
	}
	people.push(person)
	modal.close()

	salva()
	displayData()

	// pulisco i dati
	for (const input of inputData) {
		input.value = ""
	}
}