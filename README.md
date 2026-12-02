# 🩺 ClinicAgenda

## Sumário

1. [Nome do projeto](#1-nome-do-projeto)
2. [Descrição](#2-descrição)
3. [Objetivo](#3-objetivo)
4. [Tecnologias utilizadas](#4-tecnologias-utilizadas)
5. [Como usar](#5-como-usar)
6. [Funcionalidades](#6-funcionalidades)
7. [Como executar o projeto](#7-como-executar-o-projeto)
8. [Como funciona o LocalStorage](#8-como-funciona-o-localstorage)
9. [API ViaCEP](#9-api-viacep)
10. [Acessibilidade](#10-acessibilidade)
11. [Estrutura dos arquivos](#11-estrutura-dos-arquivos)

---

## 1. Nome do projeto

**ClinicAgenda** – Sistema de Controle de Consultas e Atendimentos.

## 2. Descrição

O ClinicAgenda é uma aplicação web de página única (SPA) para gerenciar pacientes e consultas médicas de uma clínica. Possui menu lateral, dashboard com indicadores, tabela de consultas com pesquisa e filtros, e formulário de cadastro e edição. Todos os dados ficam salvos no próprio navegador, sem servidor e sem banco de dados.

## 3. Objetivo

Projeto avaliativo da disciplina **Desenvolvimento Web I** do curso de **Tecnologia em Análise e Desenvolvimento de Sistemas (TADS)**. O objetivo é praticar HTML5 semântico, CSS3, JavaScript moderno (ES6+), manipulação do DOM e persistência de dados com LocalStorage, implementando um CRUD completo.

## 4. Tecnologias utilizadas

- **HTML5 semântico** (`header`, `aside`, `nav`, `main`, `section`, `article`, `footer`, `form`, `fieldset`)
- **CSS3** (variáveis, Flexbox, Grid, media queries)
- **JavaScript ES6+** (`const`/`let`, arrow function opcional, template strings, spread, `async/await`, `fetch`)
- **LocalStorage** do navegador
- **API pública ViaCEP** (consulta de endereço)

Não foram usados: banco de dados, backend, Node.js, React, Vue, Angular, Firebase ou Supabase.

## 5. Como usar

1. Abra o sistema e veja o **Dashboard** com os números gerais.
2. No menu lateral, clique em **Nova consulta** e preencha o formulário (campos com `*` são obrigatórios). Clique em **Salvar consulta**.
3. Em **Consultas**, veja a tabela com todos os registros.
4. Use a busca por nome, os filtros de especialidade, status e data. Clique em **Limpar filtros** para ver tudo de novo.
5. Clique em **✏️ Editar** para alterar uma consulta ou em **🗑️ Excluir** para removê-la (o sistema pede confirmação).
6. No formulário, digite um CEP (ex.: `85810-000`) e o endereço é preenchido automaticamente.

## 6. Funcionalidades

- Dashboard com cards: total, agendadas, confirmadas, concluídas e canceladas (calculados automaticamente).
- Lista das 5 próximas consultas no Dashboard.
- **CREATE**: cadastro de consultas com `id` único gerado automaticamente.
- **READ**: tabela carregada automaticamente ao abrir a página.
- **UPDATE**: edição com formulário preenchido e atualização pelo `id`.
- **DELETE**: exclusão com confirmação.
- Pesquisa por nome do paciente (ignora acentos e maiúsculas).
- Filtros por especialidade, status e data, com botão de limpar.
- Validações do HTML5 (`required`, `type="email"`, `type="tel"`) e do JavaScript (nome mínimo, telefone com DDD, conflito de horário do mesmo médico).
- Máscaras automáticas de telefone e CEP.
- Layout responsivo: no celular a tabela vira cartões e o menu lateral vira um menu deslizante.

## 7. Como executar o projeto

Não é necessário instalar nada.

1. Baixe ou copie a pasta `ClinicAgenda` com os 4 arquivos.
2. Dê dois cliques em `index.html` (abre no navegador) **ou** use a extensão *Live Server* do VS Code.
3. Para a busca de CEP funcionar, o computador precisa estar conectado à internet.

> Os dados ficam vinculados ao navegador e ao endereço de abertura. Abrir o arquivo direto (`file://`) e abrir pelo Live Server (`http://127.0.0.1:5500`) usam "gavetas" de LocalStorage diferentes. Escolha uma forma e mantenha-a.

## 8. Como funciona o LocalStorage

O LocalStorage é um espaço do navegador que guarda pares **chave → texto**, e os dados permanecem mesmo depois de fechar o navegador.

- Chave usada: `clinicagenda_consultas`
- Como só guarda texto, usamos `JSON.stringify()` para salvar e `JSON.parse()` para ler.

Funções do `script.js`:

| Função | Papel |
| --- | --- |
| `carregarConsultas()` | Lê com `localStorage.getItem()` e converte com `JSON.parse()` |
| `salvarConsultas(lista)` | Converte com `JSON.stringify()` e grava com `localStorage.setItem()` |
| `criarConsulta(dados)` | Adiciona um novo registro (CREATE) |
| `atualizarConsulta(id, dados)` | Troca os dados do registro com aquele `id` (UPDATE) |
| `excluirConsulta(id)` | Remove o registro com aquele `id` (DELETE) |

Os erros (por exemplo, armazenamento bloqueado ou cheio) são tratados com `try/catch` e o usuário recebe um aviso na tela.

Para ver os dados salvos: `F12` → aba **Application** (Aplicativo) → **Local Storage**.

## 9. API ViaCEP

- Endereço: `https://viacep.com.br/ws/{CEP}/json/`
- No formulário, ao digitar um CEP com 8 números e sair do campo (ou clicar em **Buscar**), o JavaScript faz um `fetch()` e preenche rua, bairro, cidade e UF.
- Se o CEP não existir ou a internet falhar, uma mensagem de erro é exibida e o formulário continua funcionando normalmente.

## 10. Acessibilidade

- HTML semântico e um único `h1`.
- Todos os campos possuem `label` associado.
- Link "Pular para o conteúdo principal" para navegação por teclado.
- Foco visível em botões e campos.
- Mensagens com `aria-live` (leitores de tela anunciam avisos).
- Ícones decorativos com `aria-hidden="true"`.
- Tabela com `caption` e `th scope="col"`.
- Contraste de cores adequado e layout responsivo.

## 11. Estrutura dos arquivos

```
ClinicAgenda/
│
├── index.html   → estrutura da página (menu, dashboard, tabela e formulário)
├── style.css    → aparência e responsividade
├── script.js    → lógica: LocalStorage, CRUD, filtros, dashboard e ViaCEP
└── README.md    → documentação do projeto
```
