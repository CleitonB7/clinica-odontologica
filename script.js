/* ===== CONTROLE DE SEÇÕES ===== */
function mostrarSecao(id) {
  document.querySelectorAll('.secao').forEach(sec => sec.classList.remove('ativa'));
  document.getElementById(id).classList.add('ativa');

  // Atualiza listas quando seção é aberta
  if (id === "lista") carregarPacientes();
  if (id === "agenda") carregarAgenda();
}

/* ===== LOGIN ===== */
const loginForm = document.getElementById("loginForm");
const msg = document.getElementById("msg");

loginForm.addEventListener("submit", function(e) {
  e.preventDefault();

  const email = document.getElementById("email").value;
  const senha = document.getElementById("senha").value;

  // Login simples (apenas para demonstração)
  if (email === "admin@clinica.com" && senha === "1234") {
    msg.style.color = "green";
    msg.textContent = "Login realizado com sucesso!";
    mostrarSecao("inicio");
  } else {
    msg.style.color = "red";
    msg.textContent = "Email ou senha inválidos!";
  }
});

/* ===== CADASTRO DE PACIENTES ===== */
const formPaciente = document.getElementById("formPaciente");
const msgPaciente = document.getElementById("msgPaciente");

formPaciente.addEventListener("submit", function(e) {
  e.preventDefault();

  const pacienteId = document.getElementById("pacienteId").value;
  const nome = document.getElementById("nome").value;
  const telefone = document.getElementById("telefone").value;
  const endereco = document.getElementById("endereco").value;
  const nascimento = document.getElementById("nascimento").value;
  const cpf = document.getElementById("cpf").value;
  const alergias = document.getElementById("alergias").value;
  const observacoes = document.getElementById("observacoes").value;

  const metodo = pacienteId ? "PUT" : "POST";
  const url = pacienteId ? `http://localhost:3000/pacientes/${pacienteId}` : "http://localhost:3000/pacientes";

  fetch(url, {
    method: metodo,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nome, telefone, endereco, nascimento, cpf, alergias, observacoes })
  })
  .then(res => res.json())
  .then(data => {
    msgPaciente.style.color = "green";
    msgPaciente.textContent = pacienteId ? "Paciente atualizado!" : "Paciente cadastrado!";
    formPaciente.reset();
    document.getElementById("pacienteId").value = "";
    mostrarSecao("lista");
  })
  .catch(err => {
    console.error(err);
    msgPaciente.style.color = "red";
    msgPaciente.textContent = "Erro ao salvar paciente!";
  });
});

// Função para carregar pacientes do back-end
function carregarPacientes() {
  fetch("http://localhost:3000/pacientes")
    .then(res => res.json())
    .then(data => {
      const lista = document.getElementById("listaPacientes");
      lista.innerHTML = ""; // limpa a lista
      data.forEach(paciente => {
        const item = document.createElement("li");
        item.textContent = `${paciente.nome} - ${paciente.telefone} - ${paciente.endereco}`;
        lista.appendChild(item);
      });
    })
    .catch(err => console.error(err));
}

/* ===== AGENDA ===== */
const agendaForm = document.getElementById("agendaForm");
const listaConsultas = document.getElementById("listaConsultas");

agendaForm.addEventListener("submit", function(e) {
  e.preventDefault();

  const nome = document.getElementById("nomeAgenda").value;
  const data = document.getElementById("dataAgenda").value;
  const hora = document.getElementById("horaAgenda").value;
  const pagamento = document.getElementById("pagamento").value;

  fetch("http://localhost:3000/agenda", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ paciente_id: nome, data, horario: hora, descricao: "", pagamento })
  })
  .then(res => res.json())
  .then(data => {
    formPaciente.reset();
    carregarAgenda();
  })
  .catch(err => console.error(err));
});

function carregarAgenda() {
  fetch("http://localhost:3000/agenda")
    .then(res => res.json())
    .then(data => {
      listaConsultas.innerHTML = "";
      data.forEach(consulta => {
        const item = document.createElement("li");
        item.textContent = `${consulta.paciente_id} - ${consulta.data} às ${consulta.horario} | Pagamento: ${consulta.pagamento}`;
        listaConsultas.appendChild(item);
      });
    })
    .catch(err => console.error(err));
}
