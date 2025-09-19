const clientes = require("../data/clientes.data");

const listar = (req, res) => {
    res.status(200).send(clientes).end();
};

const buscar = (req, res) => {
    const CPFCliente = req.params.CPF;

    var cliente_ = "não encontrado";

    clientes.forEach((cliente, index) => {
        if (cliente.CPF === CPFCliente) {
            cliente_ = cliente;
        }
    });

    res.send(cliente_).end();
};

const cadastrar = (req, res) => {
    const novoCliente = req.body;
    clientes.push(novoCliente);
    res.status(201).send("Cadastrado com Sucesso !").end();
};

const apagar = (req, res) => {
    const CPFCliente = req.params.CPF;
    
    var indice = -1;

    clientes.forEach((cliente, index) => {
        if(cliente.CPF === CPFCliente) {
            indice = index;
        }
    });

    if(indice === -1) {
        res.status(404).end();
    }else {
        clientes.splice(indice, 1);
        res.status(204).end();
    }
};

const alterar = (req, res) => {
    const clienteAlterado = req.body;

    var encontrei = false;

    clientes.forEach((cliente, index) => {
        if(cliente.CPF === clienteAlterado.CPF) {
            clientes[index] = clienteAlterado;
            encontrei = true;
        }
    });

    if(encontrei === false) {
        res.status(404).end();
    }else {
        res.status(201).end();
    }
};

const atualizar = (req, res) => {
    const CPFCliente = req.params.CPF;
    const novosDados = req.body;

    var indice = -1;

clientes.forEach((cliente, index) => {
    if(cliente.CPF === CPFCliente) indice = index;
});

    if(indice === -1) {
        res.status(404).end();
    }else {
        Object.keys(novosDados).forEach((key) => {
        clientes[indice][key] = novosDados[key];
    });
        res.status(204).end();   
    }
};

module.exports = {
    buscar,
    cadastrar
    };