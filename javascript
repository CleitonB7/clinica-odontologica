/* ============================
   PACIENTES
============================ */

let pacientes = JSON.parse(localStorage.getItem("pacientes")) || [];

function salvarPacientes() {
  localStorage.setItem("pacientes", JSON.stringify(pacientes));
}

function listarPacientes() {
  const tabela = document.getElementById("tabelaPacientes");
  if (!tabela) return;

  tabela.innerHTML = "";

  pacientes.forEach((p, index) => {
    const linha = document.createElement("tr");
    linha.innerHTML = `
      <td>${index + 1}</td>
      <td>${p.nome}</td>
      <td>${p.telefone}</td>
      <td>${p.endereco}</td>
      <td>${p.nascimento}</td>
      <td>${p.cpf}</td>
      <td>
        <button onclick="editarPaciente(${index})">Editar</button>
        <button onclick="deletarPaciente(${index})">Excluir</button>
      </td>
    `;
    tabela.appendChild(linha);
  });
}

function criarPaciente() {
  const nome = document.getElementById("nome").value;
  const telefone = document.getElementById("telefone").value;
  const endereco = document.getElementById("endereco").value;
  const nascimento = document.getElementById("nascimento").value;
  const cpf = document.getElementById("cpf").value;

  if (!nome || !telefone || !endereco || !nascimento || !cpf) {
    alert("Preencha todos os campos!");
    return;
  }

  pacientes.push({ nome, telefone, endereco, nascimento, cpf });
  salvarPacientes();
  listarPacientes();
  document.getElementById("formPaciente").reset();
}

function editarPaciente(index) {
  const p = pacientes[index];
  document.getElementById("editar_id").value = index;
  document.getElementById("editar_nome").value = p.nome;
  document.getElementById("editar_telefone").value = p.telefone;
  document.getElementById("editar_endereco").value = p.endereco;
  document.getElementById("editar_nascimento").value = p.nascimento;
  document.getElementById("editar_cpf").value = p.cpf;
}

function salvarEdicaoPaciente() {
  const index = document.getElementById("editar_id").value;
  pacientes[index] = {
    nome: document.getElementById("editar_nome").value,
    telefone: document.getElementById("editar_telefone").value,
    endereco: document.getElementById("editar_endereco").value,
    nascimento: document.getElementById("editar_nascimento").value,
    cpf: document.getElementById("editar_cpf").value,
  };
  salvarPacientes();
  listarPacientes();
}

/* ============================
   AGENDA
============================ */

let consultas = JSON.parse(localStorage.getItem("consultas")) || [];

function salvarConsultas() {
  localStorage.setItem("consultas", JSON.stringify(consultas));
}

function listarConsultas() {
  const tabela = document.getElementById("tabelaAgenda");
  if (!tabela) return;

  tabela.innerHTML = "";

  consultas.forEach((c, index) => {
    const linha = document.createElement("tr");
    linha.innerHTML = `
      <td>${index + 1}</td>
      <td>${c.paciente_nome}</td>
      <td>${c.data}</td>
      <td>${c.hora}</td>
      <td>${c.procedimento}</td>
      <td>
        <button onclick="editarConsulta(${index})">Editar</button>
        <button onclick="deletarConsulta(${index})">Excluir</button>
      </td>
    `;
    tabela.appendChild(linha);
  });
}

function criarConsulta() {
  const paciente_id = document.getElementById("paciente_id").value;
  const paciente_nome = pacientes[paciente_id]?.nome || "Paciente não encontrado";
  const data = document.getElementById("data").value;
  const hora = document.getElementById("hora").value;
  const procedimento = document.getElementById("procedimento").value;

  if (!paciente_id || !data || !hora || !procedimento) {
    alert("Preencha todos os campos!");
    return;
  }

  consultas.push({ paciente_id, paciente_nome, data, hora, procedimento });
  salvarConsultas();
  listarConsultas();
  document.getElementById("formAgenda").reset();
}

function criarConsulta() {
  const paciente_id = document.getElementById("paciente_id").value;
  const paciente_nome = pacientes[paciente_id]?.nome || "Paciente não encontrado";
  const data = document.getElementById("data").value;
  const hora = document.getElementById("hora").value;
  const procedimento = document.getElementById("procedimento").value;

  if (!paciente_id || !data || !hora || !procedimento) {
    alert("Preencha todos os campos!");
    return;
  }

  consultas.push({ paciente_id, paciente_nome, data, hora, procedimento });
  salvarConsultas();
  listarConsultas();

  // Limpa o formulário
  document.getElementById("formAgenda").reset();
}


function salvarEdicaoConsulta() {
  const index = document.getElementById("editar_agenda_id").value;
  const paciente_id = document.getElementById("editar_paciente_id").value;
  const paciente_nome = pacientes[paciente_id]?.nome || "Paciente não encontrado";

  consultas[index] = {
    paciente_id,
    paciente_nome,
    data: document.getElementById("editar_data").value,
    hora: document.getElementById("editar_hora").value,
    procedimento: document.getElementById("editar_procedimento").value,
  };

  const formAgenda = document.getElementById("formAgenda");

formAgenda.addEventListener("submit", function(e) {
  e.preventDefault(); // evita recarregar a página
  criarConsulta();
});

  salvarConsultas();
  listarConsultas();
}

function deletarPaciente(index) {
  pacientes.splice(index, 1);
  salvarPacientes();
  listarPacientes();
}

function deletarConsulta(index) {
  consultas.splice(index, 1);
  salvarConsultas();
  listarConsultas();
}

/* ============================
   CARREGAMENTO INICIAL
============================ */

window.onload = () => {
  listarPacientes();
  listarConsultas();
};
