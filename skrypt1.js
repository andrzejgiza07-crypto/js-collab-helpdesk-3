
let numerID = 1;

function dodajZgloszenie() {

    let tytul = document.getElementById("Ticket_tytul").value;
    let opis = document.getElementById("Ticket_opis").value;
    let priorytet = document.getElementById("Wybor_priorytet").value;

    if (tytul.trim() === "" || opis.trim() === "") {
        alert("Uzupełnij wszystkie pola!");
        return;
    }

    let tabela = document.getElementById("tabela");

    let wiersz = document.createElement("tr");

    let id = document.createElement("td");
    let tytulKomorka = document.createElement("td");
    let opisKomorka = document.createElement("td");
    let priorytetKomorka = document.createElement("td");

    id.textContent = numerID;
    tytulKomorka.textContent = tytul;
    opisKomorka.textContent = opis;
    priorytetKomorka.textContent = priorytet;

    wiersz.appendChild(id);
    wiersz.appendChild(tytulKomorka);
    wiersz.appendChild(opisKomorka);
    wiersz.appendChild(priorytetKomorka);

    tabela.appendChild(wiersz);

    numerID++;

    document.getElementById("Ticket_tytul").value = "";
    document.getElementById("Ticket_opis").value = "";
    document.getElementById("Wybor_priorytet").value = "Średni";
}
