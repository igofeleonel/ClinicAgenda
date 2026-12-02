const CHAVE_STORAGE = "clinicagenda_consultas";

const ESPECIALIDADES = [
  "Cardiologia",
  "Clínica Geral",
  "Dermatologia",
  "Neurologia",
  "Ortopedia",
  "Pediatria",
  "Oftalmologia",
  "Psiquiatria",
  "Endocrinologia",
  "Outras",
];

const STATUS_CONSULTA = ["Agendada", "Confirmada", "Concluída", "Cancelada"];

const CLASSE_STATUS = {
  Agendada: "status-agendada",
  Confirmada: "status-confirmada",
  Concluída: "status-concluida",
  Cancelada: "status-cancelada",
};

const TITULOS_SECAO = {
  dashboard: "Dashboard",
  consultas: "Consultas",
  formulario: "Nova consulta",
};

const barraLateral = document.querySelector("#sidebar");
const fundoBarraLateral = document.querySelector("#sidebar-fundo");
const botaoMenu = document.querySelector("#botao-menu");
const textoDataHoje = document.querySelector("#data-hoje");
const caixaMensagem = document.querySelector("#caixa-mensagem");

const botoesMenu = document.querySelectorAll(".menu-item");
const secoes = document.querySelectorAll(".secao");

// Dashboard
const indicadorTotal = document.querySelector("#indicador-total");
const indicadorAgendada = document.querySelector("#indicador-agendada");
const indicadorConfirmada = document.querySelector("#indicador-confirmada");
const indicadorConcluida = document.querySelector("#indicador-concluida");
const indicadorCancelada = document.querySelector("#indicador-cancelada");
const listaProximas = document.querySelector("#lista-proximas");
const proximasVazio = document.querySelector("#proximas-vazio");

const filtroBusca = document.querySelector("#filtro-busca");
const filtroEspecialidade = document.querySelector("#filtro-especialidade");
const filtroStatus = document.querySelector("#filtro-status");
const filtroData = document.querySelector("#filtro-data");
const botaoLimparFiltros = document.querySelector("#botao-limpar-filtros");
const botaoNovaConsulta = document.querySelector("#botao-nova-consulta");
const contadorResultados = document.querySelector("#contador-resultados");
const tabelaContainer = document.querySelector("#tabela-container");
const corpoTabela = document.querySelector("#corpo-tabela");
const tabelaVazia = document.querySelector("#tabela-vazia");

const formulario = document.querySelector("#form-consulta");
const tituloFormulario = document.querySelector("#titulo-formulario");
const botaoSalvar = document.querySelector("#botao-salvar");
const botaoCancelar = document.querySelector("#botao-cancelar");
const campoNome = document.querySelector("#campo-nome");
const campoTelefone = document.querySelector("#campo-telefone");
const campoEmail = document.querySelector("#campo-email");
const campoCep = document.querySelector("#campo-cep");
const campoRua = document.querySelector("#campo-rua");
const campoBairro = document.querySelector("#campo-bairro");
const campoCidade = document.querySelector("#campo-cidade");
const campoUf = document.querySelector("#campo-uf");
const campoEspecialidade = document.querySelector("#campo-especialidade");
const campoMedico = document.querySelector("#campo-medico");
const campoNomeConsulta = document.querySelector("#campo-nome-consulta");
const campoData = document.querySelector("#campo-data");
const campoHora = document.querySelector("#campo-hora");
const campoStatus = document.querySelector("#campo-status");
const campoObservacoes = document.querySelector("#campo-observacoes");
const botaoBuscarCep = document.querySelector("#botao-buscar-cep");

let idEmEdicao = null;

function carregarConsultas() {
  try {
    const textoSalvo = localStorage.getItem(CHAVE_STORAGE);

    if (textoSalvo === null) {
      return [];
    }

    const lista = JSON.parse(textoSalvo);
    return Array.isArray(lista) ? lista : [];
  } catch (erro) {
    console.error("Erro ao ler o LocalStorage:", erro);
    mostrarMensagem("Não foi possível ler os dados salvos.", "erro");
    return [];
  }
}

function salvarConsultas(lista) {
  try {
    localStorage.setItem(CHAVE_STORAGE, JSON.stringify(lista));
    return true;
  } catch (erro) {
    console.error("Erro ao salvar no LocalStorage:", erro);
    mostrarMensagem("Não foi possível salvar os dados no navegador.", "erro");
    return false;
  }
}

function gerarId() {
  return "c" + Date.now() + Math.floor(Math.random() * 1000);
}

function criarConsulta(dados) {
  const lista = carregarConsultas();
  const novaConsulta = { id: gerarId(), ...dados };
  lista.push(novaConsulta);
  return salvarConsultas(lista);
}

function atualizarConsulta(id, dados) {
  const lista = carregarConsultas();
  const listaAtualizada = lista.map(function (consulta) {
    return consulta.id === id ? { ...consulta, ...dados } : consulta;
  });
  return salvarConsultas(listaAtualizada);
}

function excluirConsulta(id) {
  const lista = carregarConsultas();
  const listaSemAConsulta = lista.filter(function (consulta) {
    return consulta.id !== id;
  });
  return salvarConsultas(listaSemAConsulta);
}

let temporizadorMensagem;

function mostrarMensagem(texto, tipo = "sucesso") {
  caixaMensagem.textContent = texto;
  caixaMensagem.className = "mensagem";
  caixaMensagem.classList.add("visivel", tipo);

  clearTimeout(temporizadorMensagem);
  temporizadorMensagem = setTimeout(function () {
    caixaMensagem.classList.remove("visivel");
  }, 3500);
}

function escaparHtml(texto) {
  return String(texto)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatarData(dataIso) {
  if (!dataIso) {
    return "";
  }
  const partes = dataIso.split("-");
  return partes[2] + "/" + partes[1] + "/" + partes[0];
}

function normalizarTexto(texto) {
  return String(texto)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function aplicarMascaraTelefone() {
  const numeros = campoTelefone.value.replace(/\D/g, "").slice(0, 11);
  let formatado = numeros;

  if (numeros.length > 10) {
    formatado = numeros.replace(/^(\d{2})(\d{5})(\d{4}).*/, "($1) $2-$3");
  } else if (numeros.length > 6) {
    formatado = numeros.replace(/^(\d{2})(\d{4})(\d{0,4}).*/, "($1) $2-$3");
  } else if (numeros.length > 2) {
    formatado = numeros.replace(/^(\d{2})(\d{0,5}).*/, "($1) $2");
  }

  campoTelefone.value = formatado;
}

function aplicarMascaraCep() {
  const numeros = campoCep.value.replace(/\D/g, "").slice(0, 8);
  campoCep.value =
    numeros.length > 5 ? numeros.slice(0, 5) + "-" + numeros.slice(5) : numeros;
}

function preencherSelects() {
  ESPECIALIDADES.forEach(function (especialidade) {
    const opcaoFiltro = document.createElement("option");
    opcaoFiltro.value = especialidade;
    opcaoFiltro.textContent = especialidade;
    filtroEspecialidade.appendChild(opcaoFiltro);

    const opcaoFormulario = document.createElement("option");
    opcaoFormulario.value = especialidade;
    opcaoFormulario.textContent = especialidade;
    campoEspecialidade.appendChild(opcaoFormulario);
  });

  STATUS_CONSULTA.forEach(function (status) {
    const opcaoFiltro = document.createElement("option");
    opcaoFiltro.value = status;
    opcaoFiltro.textContent = status;
    filtroStatus.appendChild(opcaoFiltro);

    const opcaoFormulario = document.createElement("option");
    opcaoFormulario.value = status;
    opcaoFormulario.textContent = status;
    campoStatus.appendChild(opcaoFormulario);
  });

  campoStatus.value = "Agendada";
}

function mostrarDataDeHoje() {
  textoDataHoje.textContent = new Date().toLocaleDateString("pt-BR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function calcularIndicadores(lista) {
  const contadores = {
    total: 0,
    Agendada: 0,
    Confirmada: 0,
    Concluída: 0,
    Cancelada: 0,
  };

  return lista.reduce(function (acumulador, consulta) {
    acumulador.total += 1;
    acumulador[consulta.status] += 1;
    return acumulador;
  }, contadores);
}

function atualizarIndicadores() {
  const indicadores = calcularIndicadores(carregarConsultas());

  indicadorTotal.textContent = indicadores.total;
  indicadorAgendada.textContent = indicadores.Agendada;
  indicadorConfirmada.textContent = indicadores.Confirmada;
  indicadorConcluida.textContent = indicadores["Concluída"];
  indicadorCancelada.textContent = indicadores.Cancelada;
}

function obterAgoraTexto() {
  const agora = new Date();
  const ano = agora.getFullYear();
  const mes = String(agora.getMonth() + 1).padStart(2, "0");
  const dia = String(agora.getDate()).padStart(2, "0");
  const hora = String(agora.getHours()).padStart(2, "0");
  const minuto = String(agora.getMinutes()).padStart(2, "0");
  return ano + "-" + mes + "-" + dia + "T" + hora + ":" + minuto;
}

function atualizarProximasConsultas() {
  const agora = obterAgoraTexto();

  const proximas = carregarConsultas()
    .filter(function (consulta) {
      const ativa =
        consulta.status === "Agendada" || consulta.status === "Confirmada";
      return ativa && consulta.data + "T" + consulta.hora >= agora;
    })
    .sort(function (a, b) {
      return (a.data + a.hora).localeCompare(b.data + b.hora);
    })
    .slice(0, 5);

  listaProximas.innerHTML = proximas
    .map(function (consulta) {
      return `
        <li>
          <span><strong>${escaparHtml(consulta.nome)}</strong> – ${escaparHtml(consulta.especialidade)}</span>
          <span>${formatarData(consulta.data)} às ${escaparHtml(consulta.hora)}
            <span class="status ${CLASSE_STATUS[consulta.status]}">${escaparHtml(consulta.status)}</span>
          </span>
        </li>`;
    })
    .join("");

  proximasVazio.classList.toggle("oculta", proximas.length > 0);
}

function filtrarConsultas() {
  const textoBusca = normalizarTexto(filtroBusca.value.trim());
  const especialidade = filtroEspecialidade.value;
  const status = filtroStatus.value;
  const data = filtroData.value;

  return carregarConsultas()
    .filter(function (consulta) {
      const combinaNome = normalizarTexto(consulta.nome).includes(textoBusca);
      const combinaEspecialidade =
        especialidade === "" || consulta.especialidade === especialidade;
      const combinaStatus = status === "" || consulta.status === status;
      const combinaData = data === "" || consulta.data === data;

      return (
        combinaNome && combinaEspecialidade && combinaStatus && combinaData
      );
    })
    .sort(function (a, b) {
      return (a.data + a.hora).localeCompare(b.data + b.hora);
    });
}

function renderizarTabela() {
  const lista = filtrarConsultas();

  corpoTabela.innerHTML = "";

  lista.forEach(function (consulta) {
    const linha = document.createElement("tr");

    linha.innerHTML = `
      <td data-rotulo="Paciente">
        <span><strong>${escaparHtml(consulta.nome)}</strong><br>
        <small>${escaparHtml(consulta.telefone)}</small></span>
      </td>
      <td data-rotulo="Especialidade">${escaparHtml(consulta.especialidade)}</td>
      <td data-rotulo="Médico">${escaparHtml(consulta.medico)}</td>
      <td data-rotulo="Consulta">${escaparHtml(consulta.nomeConsulta)}</td>
      <td data-rotulo="Data / Horário">${formatarData(consulta.data)} às ${escaparHtml(consulta.hora)}</td>
      <td data-rotulo="Status">
        <span class="status ${CLASSE_STATUS[consulta.status]}">${escaparHtml(consulta.status)}</span>
      </td>
      <td data-rotulo="Ações">
        <div class="celula-acoes">
          <button type="button" class="botao botao-pequeno botao-editar" data-acao="editar" data-id="${consulta.id}">✏️ Editar</button>
          <button type="button" class="botao botao-pequeno botao-excluir" data-acao="excluir" data-id="${consulta.id}">🗑️ Excluir</button>
        </div>
      </td>`;

    corpoTabela.appendChild(linha);
  });

  contadorResultados.textContent =
    lista.length === 1
      ? "1 consulta encontrada"
      : lista.length + " consultas encontradas";
  tabelaVazia.classList.toggle("oculta", lista.length > 0);
  tabelaContainer.classList.toggle("oculta", lista.length === 0);
}

function tratarCliqueNaTabela(evento) {
  const botao = evento.target.closest("button[data-acao]");

  if (!botao) {
    return;
  }

  const id = botao.dataset.id;

  if (botao.dataset.acao === "editar") {
    iniciarEdicao(id);
  } else if (botao.dataset.acao === "excluir") {
    confirmarExclusao(id);
  }
}

function confirmarExclusao(id) {
  const consulta = carregarConsultas().find(function (item) {
    return item.id === id;
  });

  if (!consulta) {
    return;
  }

  const confirmou = window.confirm(
    "Deseja realmente excluir a consulta de " + consulta.nome + "?",
  );

  if (confirmou && excluirConsulta(id)) {
    mostrarMensagem("Consulta excluída com sucesso.");
    atualizarTela();
  }
}

function limparFiltros() {
  filtroBusca.value = "";
  filtroEspecialidade.value = "";
  filtroStatus.value = "";
  filtroData.value = "";
  renderizarTabela();
}

function lerFormulario() {
  return {
    nome: campoNome.value.trim(),
    telefone: campoTelefone.value.trim(),
    email: campoEmail.value.trim(),
    cep: campoCep.value.trim(),
    rua: campoRua.value.trim(),
    bairro: campoBairro.value.trim(),
    cidade: campoCidade.value.trim(),
    uf: campoUf.value.trim().toUpperCase(),
    especialidade: campoEspecialidade.value,
    medico: campoMedico.value.trim(),
    nomeConsulta: campoNomeConsulta.value.trim(),
    data: campoData.value,
    hora: campoHora.value,
    status: campoStatus.value,
    observacoes: campoObservacoes.value.trim(),
  };
}

function validarConsulta(dados, idIgnorado) {
  if (dados.nome.length < 3) {
    return "O nome do paciente deve ter pelo menos 3 letras.";
  }

  const quantidadeNumerosTelefone = dados.telefone.replace(/\D/g, "").length;
  if (quantidadeNumerosTelefone < 10 || quantidadeNumerosTelefone > 11) {
    return "Informe um telefone válido com DDD.";
  }

  const existeConflito = carregarConsultas().some(function (consulta) {
    return (
      consulta.id !== idIgnorado &&
      consulta.medico.toLowerCase() === dados.medico.toLowerCase() &&
      consulta.data === dados.data &&
      consulta.hora === dados.hora &&
      consulta.status !== "Cancelada" &&
      dados.status !== "Cancelada"
    );
  });

  if (existeConflito) {
    return "Este médico já possui uma consulta neste dia e horário.";
  }

  return "";
}

function tratarEnvioDoFormulario(evento) {
  evento.preventDefault();

  if (!formulario.checkValidity()) {
    formulario.reportValidity();
    return;
  }

  const dados = lerFormulario();
  const erro = validarConsulta(dados, idEmEdicao);

  if (erro !== "") {
    mostrarMensagem(erro, "erro");
    return;
  }

  let salvou;

  if (idEmEdicao === null) {
    salvou = criarConsulta(dados);
  } else {
    salvou = atualizarConsulta(idEmEdicao, dados);
  }

  if (salvou) {
    mostrarMensagem(
      idEmEdicao === null
        ? "Consulta cadastrada com sucesso!"
        : "Consulta atualizada com sucesso!",
    );
    limparFormulario();
    atualizarTela();
    mostrarSecao("consultas");
  }
}

function limparFormulario() {
  formulario.reset();
  campoStatus.value = "Agendada";
  idEmEdicao = null;
  tituloFormulario.textContent = "➕ Nova consulta";
  botaoSalvar.textContent = "💾 Salvar consulta";
}

function iniciarEdicao(id) {
  const consulta = carregarConsultas().find(function (item) {
    return item.id === id;
  });

  if (!consulta) {
    return;
  }

  idEmEdicao = id;

  campoNome.value = consulta.nome;
  campoTelefone.value = consulta.telefone;
  campoEmail.value = consulta.email;
  campoCep.value = consulta.cep || "";
  campoRua.value = consulta.rua || "";
  campoBairro.value = consulta.bairro || "";
  campoCidade.value = consulta.cidade || "";
  campoUf.value = consulta.uf || "";
  campoEspecialidade.value = consulta.especialidade;
  campoMedico.value = consulta.medico;
  campoNomeConsulta.value = consulta.nomeConsulta;
  campoData.value = consulta.data;
  campoHora.value = consulta.hora;
  campoStatus.value = consulta.status;
  campoObservacoes.value = consulta.observacoes || "";

  tituloFormulario.textContent = "✏️ Editar consulta";
  botaoSalvar.textContent = "💾 Atualizar consulta";
  mostrarSecao("formulario", true);
}

async function buscarEnderecoPorCep() {
  const cep = campoCep.value.replace(/\D/g, "");

  if (cep.length !== 8) {
    mostrarMensagem("Digite um CEP com 8 números.", "erro");
    return;
  }

  try {
    mostrarMensagem("Buscando CEP...", "info");

    const resposta = await fetch("https://viacep.com.br/ws/" + cep + "/json/");

    if (!resposta.ok) {
      throw new Error("Resposta inválida da API");
    }

    const dados = await resposta.json();

    if (dados.erro) {
      mostrarMensagem("CEP não encontrado.", "erro");
      return;
    }

    campoRua.value = dados.logradouro || "";
    campoBairro.value = dados.bairro || "";
    campoCidade.value = dados.localidade || "";
    campoUf.value = dados.uf || "";

    mostrarMensagem("Endereço preenchido automaticamente!");
  } catch (erro) {
    console.error("Erro ao consultar o ViaCEP:", erro);
    mostrarMensagem(
      "Não foi possível consultar o CEP. Verifique sua internet.",
      "erro",
    );
  }
}

function buscarCepAoSairDoCampo() {
  if (campoCep.value.replace(/\D/g, "").length === 8) {
    buscarEnderecoPorCep();
  }
}

function mostrarSecao(nome, manterEdicao = false) {
  if (nome === "formulario" && !manterEdicao) {
    limparFormulario();
  }

  secoes.forEach(function (secao) {
    secao.classList.toggle("oculta", secao.id !== "secao-" + nome);
  });

  botoesMenu.forEach(function (botao) {
    botao.classList.toggle("ativo", botao.dataset.secao === nome);
  });

  document.title = "ClinicAgenda - " + TITULOS_SECAO[nome];
  fecharMenuLateral();
  window.scrollTo(0, 0);
}

function abrirMenuLateral() {
  barraLateral.classList.add("aberta");
  fundoBarraLateral.classList.remove("oculta");
}

function fecharMenuLateral() {
  barraLateral.classList.remove("aberta");
  fundoBarraLateral.classList.add("oculta");
}

function atualizarTela() {
  atualizarIndicadores();
  atualizarProximasConsultas();
  renderizarTabela();
}

function iniciarAplicacao() {
  preencherSelects();
  mostrarDataDeHoje();

  botoesMenu.forEach(function (botao) {
    botao.addEventListener("click", function () {
      mostrarSecao(botao.dataset.secao);
    });
  });
  botaoMenu.addEventListener("click", abrirMenuLateral);
  fundoBarraLateral.addEventListener("click", fecharMenuLateral);

  filtroBusca.addEventListener("input", renderizarTabela);
  filtroEspecialidade.addEventListener("change", renderizarTabela);
  filtroStatus.addEventListener("change", renderizarTabela);
  filtroData.addEventListener("change", renderizarTabela);
  botaoLimparFiltros.addEventListener("click", limparFiltros);
  botaoNovaConsulta.addEventListener("click", function () {
    mostrarSecao("formulario");
  });

  corpoTabela.addEventListener("click", tratarCliqueNaTabela);

  formulario.addEventListener("submit", tratarEnvioDoFormulario);
  botaoCancelar.addEventListener("click", function () {
    limparFormulario();
    mostrarSecao("consultas");
  });
  campoTelefone.addEventListener("input", aplicarMascaraTelefone);
  campoCep.addEventListener("input", aplicarMascaraCep);
  campoCep.addEventListener("blur", buscarCepAoSairDoCampo);
  botaoBuscarCep.addEventListener("click", buscarEnderecoPorCep);

  atualizarTela();
  mostrarSecao("dashboard");
}

iniciarAplicacao();
