export function validarCliente(nome, email) {
  if (!nome || !email) {
    return "Preencha todos os campos.";
  }

  if (!email.includes("@")) {
    return "Digite um e-mail válido.";
  }

  return "";
}

export function calcularTotalClientes(clientes) {
  return clientes.reduce(function(total) {
    return total + 1;
  }, 0);
}

export function contarEmailsValidos(clientes) {
  const emailsValidos = clientes.filter(function(cliente) {
    return cliente.email.includes("@");
  });

  return emailsValidos.length;
}

export function criarListaClientes(clientes) {
  return clientes.map(function(cliente) {
    return {
      id: cliente._id,
      nome: cliente.nome,
      email: cliente.email
    };
  });
}

export function procurarClientePorId(clientes, id) {
  return clientes.find(function(cliente) {
    return cliente._id === id;
  });
}
