"use strict";

let tbody = document.querySelector("tbody")
document.querySelector("button").addEventListener("click", fillTable)

async function fillTable() {
	let url = "https://randomuser.me/api"
	let parametri = { "results": 20, "gender": "male" }

	try {
		//Converte in formato url encode (url?results=20&gender=male)
		const response = await axios.get(url, { "params" : parametri });

		let people = response.data
		console.log(people)

		for (let person of people.results) {
			let tr = document.createElement("tr")
			tbody.appendChild(tr)
			let td = document.createElement("td")
			tr.appendChild(td)
			td.textContent = person.name.first + " " + person.name.last
			td = document.createElement("td")
			tr.appendChild(td)
			td.textContent = person.location.city
			td = document.createElement("td")
			tr.appendChild(td)
			td.textContent = person.location.country
			td = document.createElement("td")
			tr.appendChild(td)
			td.textContent = person.nat
		}
	} catch (error) {
		alert(error);
	}
}
