import { Cliente, ClienteService } from "./classes.js";
import {
  validarCliente,
  calcularTotalClientes,
  contarEmailsValidos,
  criarListaClientes,
  procurarClientePorId
} from "./utils.js";

// IMPORTANTE:
// Entre no site https://crudcrud.com/
// Copie sua URL única e substitua o texto abaixo.
// Exemplo:
// const API_URL = "https://crudcrud.com/api/SEU_CODIGO/clientes";

const API_URL = "https://crudcrud.com/api/c1d6fc6382a0495393e8e99ddb7f2fb1";

const service = new ClienteService(API_URL);

const formCliente = document.getElementById("formCliente");
const listaClientes = document.getElementById("listaClientes");
const mensagem = document.getElementById("mensagem");
const totalClientes = document.getElementById("totalClientes");
const emailsCadastrados = document.getElementById("emailsCadastrados");

let clientesAtuais = [];

formCliente.addEventListener("submit", async function(evento) {
  evento.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim();

  const erro = validarCliente(nome, email);

  if (erro) {
    mensagem.textContent = erro;
    return;
  }

  const cliente = new Cliente(nome, email);

  try {
    await service.cadastrar(cliente);
    mensagem.textContent = "Cliente cadastrado com sucesso!";
    formCliente.reset();
    await carregarClientes();
  } catch (erro) {
    mensagem.textContent = "Erro ao cadastrar. Verifique a URL do CrudCrud.";
    console.log(erro);
  }
});

async function carregarClientes() {
  try {
    clientesAtuais = await service.listar();
    renderizarClientes(clientesAtuais);
    atualizarResumo(clientesAtuais);
  } catch (erro) {
    mensagem.textContent = "Erro ao carregar clientes. Verifique a URL do CrudCrud.";
    console.log(erro);
  }
}

function renderizarClientes(clientes) {
  listaClientes.innerHTML = "";

  const clientesFormatados = criarListaClientes(clientes);

  clientesFormatados.forEach(function(cliente) {
    const item = document.createElement("li");

    const dadosCliente = document.createElement("span");
    dadosCliente.innerHTML = `<strong>${cliente.nome}</strong><br>${cliente.email}`;

    const botaoExcluir = document.createElement("button");
    botaoExcluir.textContent = "Excluir";
    botaoExcluir.classList.add("btn-excluir");

    botaoExcluir.addEventListener("click", function() {
      excluirCliente(cliente.id);
    });

    item.appendChild(dadosCliente);
    item.appendChild(botaoExcluir);
    listaClientes.appendChild(item);
  });
}

async function excluirCliente(id) {
  const clienteEncontrado = procurarClientePorId(clientesAtuais, id);

  if (!clienteEncontrado) {
    mensagem.textContent = "Cliente não encontrado.";
    return;
  }

  try {
    await service.excluir(id);
    mensagem.textContent = "Cliente excluído com sucesso!";
    await carregarClientes();
  } catch (erro) {
    mensagem.textContent = "Erro ao excluir cliente.";
    console.log(erro);
  }
}

function atualizarResumo(clientes) {
  const total = calcularTotalClientes(clientes);
  const emails = contarEmailsValidos(clientes);

  totalClientes.textContent = "Total de clientes: " + total;
  emailsCadastrados.textContent = "E-mails cadastrados: " + emails;
}

carregarClientes();
