function adicionarNota() {

const input = document.getElementById("notaInput");
const texto = input.value;

if(texto === "") return;

const lista = document.getElementById("listaNotas");

const item = document.createElement("li");
item.className = "list-group-item";
item.textContent = texto;

lista.appendChild(item);

input.value = "";
}