'use client'

function Objetos() {

    const listaNumeros = [3,10,9,7,821,-999]
    const listaNomes = ["Isa","Gi"]
    const listaUsuarios = [
        {
            id: 4,
            nome: "quatro",
            email: "quatro.melhorNumeroDoMundo@patinete.br"
        }, /* Essa virgula separa os objetos dentro da lista*/
        {
            id: 555,
            nome: "Caroline",
            email: "IsaCaroline@potato.uk"
        },
        {
            id: 777,
            nome: "Ornitorrinco",
            email: "o_lojista_de_laringes@comercial.com"
        }
    ]

    console.log(listaUsuarios)

    const usuario = {
        nome: "Zabely",
        dataNascimento: "05/11/2002",
        idade: 23,
        admin: true,
    }

    console.log(usuario)
    /*
    PARA APARECER A ESTRUTURA: ffc

    quando é criada uma variavel e esta dentro de chaves, ele vira um objeto.
    quando --- utilizamos []

    para ver um objeto, apenas com console.log
    para mostrar ao usuario: {nomeObjeto.nomeVariavel}

    sempre vamos utilizar apenas pedaços do objeto

    é possivel fazer uma lista dentro de uma objeto
    é possivel fazer uma lista com objetos dentro de um objeto
    */


    return ( 
        <div>
            <h1>Objetos em Javascript</h1>
            <p>Conhecendo o famoso JSON, a estrutura mais usada da programação</p>

            <p>Seja bem-vindo {usuario.nome}, você nasceu em {usuario.dataNascimento} e tem {usuario.idade} anos.</p>
            <p> Top 5 melhores números: {listaNumeros[1]}</p>
            <p> Top 3 bichos: {listaUsuarios[2].nome} </p>
        </div>
     );
}

export default Objetos;