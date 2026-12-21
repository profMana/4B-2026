
const qrText = document.getElementById("qr-text");
const qrSize = document.getElementById("qr-size");
const qrContainer = document.getElementById("qr-container");
const button = document.getElementById("btnGenerate");

button.addEventListener("click", generateQR);	
// Genera anche premendo "Invio" nell'qrText
qrText.addEventListener("keypress", (event) => {
	if (event.key === "Enter") {
		generateQR();
	}
});	


const qrOptions =  {
	width: 256,
	height: 256,
	correctLevel: QRCode.CorrectLevel.Q,
	colorDark: "#000000",
	colorLight: "#ffffff",
}


function generateQR(){	
    const text = qrText.value.trim();
    const size = Number(qrSize.value);
	
    if(!text) {
        alert("Inserisci un testo o un URL valido");
        return; 
    }
	qrOptions["width"] = size
	qrOptions["height"] = size
	// se la dimensione è fissa questo può essere fatto all'esterno
	qrContainer.innerHTML = ""
	const qrcode = new QRCode(qrContainer, qrOptions);	
	qrcode.makeCode(text);
	//qrcode.clear(); ?
}


/*	
	
    correctLevel :
	I correctLevel definiscono quanta parte del codice QR può essere danneggiata,
	sporcata o coperta senza che il codice smetta di funzionare.
    La funzione aggiunge dati extra (ridondanti) all'interno del disegno del QR. 
	Più alto è il livello scelto, più dati di "scorta" vengono inseriti.	
		0 = L  
		1 = M 
		2 = Q
		3 = H

*/
