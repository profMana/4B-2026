"use strict"

let tabUsers = document.getElementById("tabUsers")
let tabUsersContent = null;


const gridOptions = {
	columns:[
		// definisco a quale chiave del json devono essere collegate le colonne
		// e quale valore usare all'interno del TH corrispondente
		// la chiave name indica cosa visualizzare nell'intestazione,
		// mentre la chiave id indica il campo da visualizzare
		{ id: "id", name: "ID" },
		{ id: "nome", name: "Nome" },
        { id: "email", name: "Email" },
        { id: "citta", name: "Città" },
		// aggiungo una quinta colonna costituita da un checkbox personalizzato
		{
			name: "Seleziona",
			// disattivo l'ordinamento
			sort: false,
			// compongo la cella in modo personalizzato
			// data: value della cella corrente (null) 
			// row: riga corrente con tutte le sue celle
			formatter: (data, row) => {
				const id = row.cells[0].data;
				// salvo l'id dell'utente dentro data-id
				return gridjs.html(
					`<input type="checkbox" class="row-check" data-id="${id}" />`
				)							   
			}
		}
	],
	// search che funziona su tutti i campi
	search: true,
	// ordinamento su tutte le colonne tranne quelle sort:false
	sort: true,
	
	// Paginazione a 5 righe per pagina
	pagination: {
		limit: 5,
		summary: true // Mostra il riepilogo "X - Y di Z"
	},
	
	// Traduzione delle etichette in italiano
	language: {
		search: {
			placeholder: "Cerca..."
		},
		pagination: {
			previous: "<-",
			next: "->",
			showing: "Elementi",
			of: " di",
			to: "-",
			results: () => "totali"
		},
		loading: "Caricamento...",
		noRecordsFound: "Nessun risultato trovato",
		error: "Errore durante il caricamento dei dati"
	} 	
}


loadTable();
function loadTable(){	
    if(tabUsersContent){
	    // cancello il contenuto html di tabUsers
	    tabUsersContent.destroy();	  
    }
	gridOptions["data"] = data
	//Così mette l'header, i check e i dati
    tabUsersContent = new gridjs.Grid(gridOptions).render(tabUsers)
	
	//Così mette solo i dati
    //tabUsersContent = new gridjs.Grid({data:data}).render(tabUsers)
}	


// delegated event sugli elementi con classe .row-check
tabUsers.addEventListener("change", function (e) {
	if (e.target && e.target.classList.contains("row-check")) {
		const id = e.target.dataset.id
		if(e.target.checked)
			alert("Record selezionato " + id);
		else 
			alert("Record deselezionato " + id);
	}
});

btnLoad.addEventListener("click", loadTable)