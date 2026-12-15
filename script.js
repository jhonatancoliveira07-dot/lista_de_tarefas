const btn = document.getElementById("btn");
const formulario = document.getElementById("formulario");
const textos = document.getElementById("textos");
const lista = document.getElementById("lista");


const STORAGE_KEY = "@lista_de_tarefas_script";


let tarefas = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];



function salvarTarefas() {


    localStorage.setItem(STORAGE_KEY,"tarefa", tarefaJson);

}

function adicionarTarefa() {
    const novaTarefa = {
    id: Date.now(),
    texto: texto.trim(),
    concluida: false,
};

tarefas.push(novaTarefa);
salvarTarefa();
renderizarTarefa();
}

function alternarTarefa(id) {
tarefas = tarefas.map((tarefa) =>
    tarefa.id === id ? { ...tarefa, concluida: !tarefa.concluida } : tarefa
);

salvarTarefas();
renderizarTarefas();
}


function removerTarefa(id) {
tarefas = tarefas.filter((tarefa) => tarefa.id !== id);

salvarTarefas();
renderizarTarefas();
}

function renderizarTarefas() {
listaTarefas.innerHTML = "";

if (tarefas.length === 0) {
    const aviso = document.createElement("li");
    aviso.className = "mensagem-vazia";
    aviso.textContent = "Nenhuma tarefa cadastrada no momento.";
    listaTarefas.appendChild(aviso);
    return;
}

tarefas.forEach((tarefa) => {
    const li = document.createElement("li");
    li.className = "item-tarefa";

    const label = document.createElement("label");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = tarefa.concluida;
    checkbox.addEventListener("change", () => alternarTarefa(tarefa.id));

    const span = document.createElement("span");
    span.className = "texto-tarefa";
    span.textContent = tarefa.texto;
    if (tarefa.concluida) {
    span.classList.add("concluida");
    }

    label.appendChild(checkbox);
    label.appendChild(span);

    const btnRemover = document.createElement("button");
    btnRemover.type = "button";
    btnRemover.className = "btn-remover";
    btnRemover.textContent = "Excluir";
    btnRemover.addEventListener("click", () => removerTarefa(tarefa.id));

    li.appendChild(label);
    li.appendChild(btnRemover);
    listaTarefas.appendChild(li);
});
}

btn.addEventListener("submit", (evento) => {
evento.preventDefault();

const textoLimpo = inputTarefa.value.trim();
if (!textoLimpo) {
    inputTarefa.focus();
    return;
}

adicionarTarefa(textoLimpo);
inputTarefa.value = "";
inputTarefa.focus();
});

renderizarTarefas();