const entradaTarefa = document.getElementById("input-task");
const botaoAdicionar = document.getElementById("add-button");
const lista = document.getElementById("task-list");

const tarefasSalvas = localStorage.getItem("tarefas");

// Se houver algo lá, traduzimos de volta para Array.
// Se estiver vazio, começamos com um Array novo.
let minhasTarefas = tarefasSalvas ? JSON.parse(tarefasSalvas) : [];

function exibirTarefas(texto) {
  const btncheck = document.createElement("input");
  const novoItem = document.createElement("li");
  const p = document.createElement("p");
  const botaoExcluir = document.createElement("button");

  btncheck.type = "checkbox";
  btncheck.classList.add("checkbox");

  p.textContent = texto;
  novoItem.classList.add("item-lista");

  botaoExcluir.textContent = "Excluir";
  botaoExcluir.classList.add("btn-excluir");

  botaoExcluir.addEventListener("click", function () {
    novoItem.remove();

    const indice = minhasTarefas.indexOf(texto);
    if (indice > -1) {
      minhasTarefas.splice(indice, 1);
    }

    localStorage.setItem("tarefas", JSON.stringify(minhasTarefas));
  });

  btncheck.addEventListener("change", function () {
    if (btncheck.checked) {
      novoItem.classList.add("tarefa-concluida");
      p.classList.add("texto-concluido");
    } else {
      novoItem.classList.remove("tarefa-concluida");
      p.classList.remove("texto-concluido");
    }
  });

  novoItem.prepend(btncheck);
  novoItem.appendChild(p);
  lista.prepend(novoItem);
  novoItem.appendChild(botaoExcluir);
}

minhasTarefas.forEach(function (tarefa) {
  exibirTarefas(tarefa);
});

botaoAdicionar.addEventListener("click", function () {
  const tarefa = entradaTarefa.value;
  console.log("Tarefa adicionada:", tarefa);

  if (tarefa !== "") {
    minhasTarefas.push(tarefa);
    exibirTarefas(tarefa);

    localStorage.setItem("tarefas", JSON.stringify(minhasTarefas));

    entradaTarefa.value = "";
  } else {
    alert("Por favor, insira uma tarefa antes de adicionar.");
  }
});

function limparTarefas() {
  minhasTarefas = [];
  localStorage.removeItem("tarefas");
  lista.innerHTML = "";
}
