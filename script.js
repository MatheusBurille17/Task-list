const entradaTarefa = document.getElementById("input-task");
const botaoAdicionar = document.getElementById("add-button");
const lista = document.getElementById("task-list");

const tarefasSalvas = localStorage.getItem("tarefas");

// Se houver algo lá, traduzimos de volta para Array.
// Se estiver vazio, começamos com um Array novo.
let minhasTarefas = tarefasSalvas ? JSON.parse(tarefasSalvas) : [];

function btnExcluir(novoItem, texto) {
  novoItem.remove();

  const indice = minhasTarefas.indexOf(texto);
  if (indice > -1) {
    minhasTarefas.splice(indice, 1);
  }

  localStorage.setItem("tarefas", JSON.stringify(minhasTarefas));
}

function atualizarMemoria() {
  const novaLista = [];
  const itens = document.querySelectorAll(".item-lista");

  itens.forEach(function (li) {
    const texto = li.querySelector("p").textContent;
    const checkbox = li.querySelector(".checkbox").checked;

    novaLista.push({
      texto: texto,
      concluida: checkbox,
    });
  });

  // Atualizamos o Array global e o LocalStorage
  minhasTarefas = novaLista;
  localStorage.setItem("tarefas", JSON.stringify(minhasTarefas));
}

function exibirTarefas(tarefaObj) {
  const novoItem = document.createElement("li");
  novoItem.classList.add("item-lista");

  const p = document.createElement("p");
  p.textContent = tarefaObj.texto;

  const btncheck = document.createElement("input");
  btncheck.type = "checkbox";
  btncheck.classList.add("checkbox");

  if (tarefaObj.concluida) {
    btncheck.checked = true;
    p.classList.add("texto-concluido");
    novoItem.classList.add("tarefa-concluida");
  }

  const btnSeta = document.createElement("button");
  btnSeta.textContent = "→";
  btnSeta.classList.add("btn-seta");

  const botaoEditar = document.createElement("button");
  botaoEditar.textContent = "E";
  botaoEditar.classList.add("btn-editar");

  const botaoExcluir = document.createElement("button");
  botaoExcluir.textContent = "X";
  botaoExcluir.classList.add("btn-excluir");

  botaoEditar.addEventListener("click", function () {
    const edicao = p.classList.contains("editando");

    if (!edicao) {
      p.contentEditable = "true";
      p.focus();
      p.classList.add("editando");
      botaoEditar.textContent = "S";
      botaoEditar.style.backgroundColor = "#4CAF50";
    } else {
      p.contentEditable = "false";
      p.classList.remove("editando");
      botaoEditar.textContent = "E";
      botaoEditar.style.backgroundColor = "#e3f2fd";

      atualizarMemoria();
    }
  });

  botaoExcluir.addEventListener("click", function () {
    btnExcluir(novoItem, p.textContent);
  });

  btncheck.addEventListener("change", function () {
    if (btncheck.checked) {
      novoItem.classList.add("tarefa-concluida");
      p.classList.add("texto-concluido");
    } else {
      novoItem.classList.remove("tarefa-concluida");
      p.classList.remove("texto-concluido");
    }

    atualizarMemoria();
  });

  btnSeta.addEventListener("click", function () {
    botaoExcluir.classList.toggle("btn-excluir-visible");
    botaoEditar.classList.toggle("btn-editar-visible");

    if (botaoExcluir.classList.contains("btn-excluir-visible")) {
      btnSeta.textContent = "←";
    } else {
      btnSeta.textContent = "→";
    }
  });

  lista.prepend(novoItem);
  novoItem.prepend(btncheck);
  novoItem.appendChild(p);
  novoItem.appendChild(btnSeta);
  novoItem.appendChild(botaoEditar);
  novoItem.appendChild(botaoExcluir);
}

minhasTarefas.forEach(function (tarefa) {
  exibirTarefas(tarefa);
});

botaoAdicionar.addEventListener("click", function () {
  const tarefaTexto = entradaTarefa.value.trim();
  console.log("Tarefa adicionada:", tarefaTexto);

  if (tarefaTexto !== "") {
    const novaTarefaObj = {
      texto: tarefaTexto,
      concluida: false,
    };
    minhasTarefas.push(novaTarefaObj);
    exibirTarefas(novaTarefaObj);

    localStorage.setItem("tarefas", JSON.stringify(minhasTarefas));

    entradaTarefa.value = "";
  }
});

function limparTarefas() {
  minhasTarefas = [];
  localStorage.removeItem("tarefas");
  lista.innerHTML = "";
}
