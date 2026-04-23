# TaskFlow – Gerenciador de Tarefas

TaskFlow é uma aplicação web simples de gerenciamento de tarefas desenvolvida para praticar conceitos fundamentais de desenvolvimento front-end, como manipulação do DOM, eventos em JavaScript e armazenamento de dados no navegador.

Este projeto faz parte do meu portfólio pessoal como desenvolvedor.

---

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript (Vanilla JS)
- LocalStorage

---

## Funcionalidades

- Criar novas tarefas
- Definir prioridade das tarefas
- Marcar tarefas como concluídas
- Filtrar tarefas (todas, pendentes e concluídas)
- Barra de progresso baseada nas tarefas concluídas
- Persistência de dados com LocalStorage

---

## Estrutura do projeto

```
to-do-list
│
├── index.html
├── style.css
├── script.js
└── README.md
```

- **index.html** → Estrutura da interface
- **style.css** → Estilização da aplicação
- **script.js** → Lógica e funcionamento do sistema
- **README.md** → Documentação do projeto

---

## Estrutura de dados

As tarefas são armazenadas como objetos em um array:

```javascript
let tasks = [
  {
    id: 1,
    text: "Estudar JavaScript",
    priority: "alta",
    done: false,
  },
];
```

Cada objeto representa uma tarefa com seu estado e prioridade.

---

## Conceitos praticados

Este projeto utiliza diversos conceitos importantes de programação:

- Manipulação do DOM
- Eventos em JavaScript
- Estruturas de dados (arrays e objetos)
- Persistência de dados com LocalStorage
- Organização de código em projetos front-end
