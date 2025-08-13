//chamando as bibliotecas
const express = require('express');
const cors = require('cors')

const app = express(); //fazendo o app
const dados1 = require('./dados1.json'); //chamando os dados
const dados2 = require('./dados2.json')
const dados3 = require('./dados3.json')

app.use(cors()); //diz q o app ta usando o cors
app.use(express.json()); //recebe e envia dados em formato json

//cria um endpoint para retornar pesquisa.
app.post('/buscarPessoas', (req, res)=>{
    const {nome} = req.body; //pega o que a pessoa digitou no input
    const resultado = dados1.filter(pessoa =>
        pessoa.nome.toLowerCase().includes(nome.toLowerCase()) //mudando o nome para minusculo
    )
    return res.json(resultado);
})

app.post('/buscarCarros', (req, res)=>{
    const {modelo} = req.body;
    const resultado2 = dados2.filter(carro =>
        carro.modelo.toLowerCase().includes(modelo.toLowerCase())
    )
    return res.json(resultado2);
})

app.post('/buscarFilmes', (req, res)=>{
    const {titulo} = req.body;
    const resultado3 = dados3.filter(filme =>
        filme.titulo.toLowerCase().includes(titulo.toLowerCase())
    )
    return res.json(resultado3);
})

app.listen(8000, ()=>{
    console.log('Servidor rodando')
})