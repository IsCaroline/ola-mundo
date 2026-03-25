'use client'

import "./vendas.css"
import { useEffect, useState } from "react";
import supabase from "../conexao/supabase";
import consultaVendas from "./[id]/page";
//import 'bootstrap/font/bootstrap-icons.css';
//import 'bootstrap-icons/font/bootstrap-icons.css';

function Vendas() {

    const [usuario, alteraUsuario] = useState()
    const [livro, alteraLivro] = useState()
    const [quantidade, alteraQuantidade] = useState()
    const [pagamento, alteraPagamento] = useState()
    const [observacao, alteraObservacao] = useState()

    const [editando, alteraEditando] = useState(null)

    //listagem
    const [listaVendas, alteraListaVendas] = useState([])
    const [listaUsuarios, alteraListaUsuarios] = useState([])
    const [listaLivros, alteraListaLivros] = useState([])

    //pesqusa
    const [inputPesquisaPagamento, alteraInputPesquisaPagamento] = useState([])
    const [inputPesquisaObservacao, alteraInputPesquisaObsevacao] = useState([])
    const [inputPesquisaData, alteraInputPesquisaData] = useState([])
    const [inputPesquisaIdUsuario, alteraInputPesquisaIdUsuario] = useState([])
    const [inputPesquisaIdProdutos, alteraInputPesquisaIdProdutos] = useState([])
    const [inputPesquisaMaiorVenda, alteraInputPesquisaMaiorVenda] = useState([])
    const [inputPesquisaVendasHoje, alteraInputPesquisaVendasHoje] = useState([])

    async function buscaLivros() { //só colocar async quando vai mandar algo para o banco

        const { data, error } = await supabase
            .from('livros')
            .select()
        alteraListaLivros(data)

    }

    async function buscaUsuarios() {

        const { data, error } = await supabase
            .from('usuarios')
            .select()
        alteraListaUsuarios(data)

    }

    async function buscaTodos() {

        const { data, error } = await supabase
            .from('vendas')
            .select(`
                *,
                id_usuario (*),
                id_livro (*)
            `)

        console.log(data)

        alteraListaVendas(data)

    }

    async function excluir(id) {
        const opcao = confirm("Tem certeza que deseja excluir?")
        if (opcao == false) {
            return
        }

        const response = await supabase.from('vendas').delete().eq('id', id)
    }

    function editar(objeto) { //objeto (no botao) q estou editando

        alteraQuantidade(objeto.quantidade)
        alteraPagamento(objeto.pagamento)
        alteraObservacao(objeto.observacao)

        alteraEditando(objeto.id)

    }

    function cancelaEdicao() { //limpar campos

        alteraQuantidade("")
        alteraPagamento("")
        alteraObservacao("")

        alteraEditando(null)

    }

    async function atualizar() {

        const obj = {
            quantidade: quantidade,
            pagamento: pagamento,
            observacao: observacao
        }

        const { error } = await supabase
        .from('vendas')
        .update(obj)
        .eq('id', editando)

        if(error == null){
            alert("Atualização reslizada com sucesso!")
            cancelaEdicao() /* limpa os campos */
            buscaTodos() /* atualiza a pg */
        }else{
            alert("Dados inválidos! Verifique os campos e tente novamente...")
        }

    }

    function formataData(data) {
        let data_formatada = new Date(data)
        data_formatada = data_formatada.toLocaleDateString()
        return data_formatada
    }

    function formataHoras(horas) {
        let horas_formatadas = new Date(horas)
        horas_formatadas = horas_formatadas.toLocaleTimeString()
        return horas_formatadas
    }

    function formataPagamento(pagamento) {

        if (pagamento == "pix") {
            return <span class="badge rounded-pill text-bg-primary">PIX</span>
        }

        if (pagamento == "cartao_debito") {
            return <span class="badge rounded-pill text-bg-danger">Debito</span>
        }

        if (pagamento == "cartao_credito" || pagamento == "credito") {
            return <span class="badge rounded-pill text-bg-success">Crédito</span>
        }

        if (pagamento == "boleto") {
            return <span class="badge rounded-pill text-bg-secondary">Boleto</span>
        }

    }

    async function salvar(e) {

        e.preventDefault()

        const obj = {
            id_usuario: usuario,
            id_livro: livro,
            quantidade: quantidade,
            pagamento: pagamento,
            observacao: observacao
        }

        console.log(obj)

        const { error } = await supabase.from('usuarios').insert(obj)
        console.log(error)

    }

    // funções de pesquisa
    async function pesquisaPagamento() {
        const { data, error } = await supabase
            .from('vendas')
            .select(`*, id_usuario(*), id_livro(*)`)
            .eq('pagamento', inputPesquisaPagamento)
        alteraListaVendas(data)
    }

    async function pesquisaObservacao() {
        const { data, error } = await supabase
            .from('vendas')
            .select(`*, id_usuario(*), id_livro(*)`)
            .ilike('observacao', '%' + inputPesquisaObservacao + '%') //like, como, parecido, no meio. % no começo e no final serve para pesquisar a palavra em qualquer posição

        alteraListaVendas(data)
    }

    async function pesquisaData() {
        const { data, error } = await supabase
            .from('vendas')
            .select(`*, id_usuario(*), id_livro(*)`)
            .gt('created_at', inputPesquisaData + " 00:00:00+00")
            .lt('created_at', inputPesquisaData + " 23:59:00+00")

        alteraListaVendas(data)
    }

    async function pesquisaMaiorVenda() {
        const { data, error } = await supabase
            .from('vendas')
            .select(`*, id_usuario(*), id_livro(*)`)
            .order('quantidade', { ascending: false }) // do maior para o menor
            .limit(1)

        alteraListaVendas(data)
    }

    async function pesquisaIdProduto() {
    }

    async function pesquisaIdUsuario() {
    }

    async function pesquisaVendasHoje() {
        const { data, error } = await supabase
            .from('vendas')
            .select(`*, id_usuario(*), id_livro(*)`)
            .gt('created_at', new Date().toISOString().slipt("T") + " 00:00:00+00")
            .lt('created_at', new Date().toISOString().slipt("T") + " 23:59:00+00")

        alteraListaVendas(data)
    }


    useEffect(() => {
        buscaTodos()
        buscaUsuarios()
        buscaLivros()
    }, [])

    return (

        <div>
            {/* https://wa.me/55numero */}
            <a href="https://api.whatsapp.com/?phone=5516991731686&text=Olá! :)">
                <img class="zap rounded-circle" src="https://store-images.s-microsoft.com/image/apps.8453.13655054093851568.4a371b72-2ce8-4bdb-9d83-be49894d3fa0.7f3687b9-847d-4f86-bb5c-c73259e2b38e" />
            </a>

            <h1>Vendas</h1>

            <hr />

            <form onSubmit={salvar}>
                <p>Selecione o usuário</p>

                <select disabled={editando != null} onChange={e => alteraUsuario(e.target.value)} >
                    <option>Selecione...</option>
                    {
                        listaUsuarios.map(
                            item => <option value={item.id} > {item.nome} </option>
                        )
                    }
                </select>

                <br />

                <p>Digite o livro</p>
                <select disabled={editando != null} onChange={e => alteraLivro(e.target.value)} >
                    <option>Selecione...</option>
                    {
                        listaLivros.map(
                            item => <option value={item.id} > {item.nome} </option>
                        )
                    }
                </select>
                <br />
                <p>Digite a quantidade</p>
                <input value={quantidade} onChange={e => alteraQuantidade(e.target.value)} />
                <br />
                <p>Digite a forma de pagamento</p>
                <input value={pagamento} onChange={e => alteraPagamento(e.target.value)} />
                <br />
                <p>Digite uma observação</p>
                <input value={observacao} onChange={e => alteraObservacao(e.target.value)} />
                <br />
                <br />

                {
                    editando != null ?
                        <div>
                            <button onClick={() => atualizar()}>Atulizar</button>
                            <button onClick={() => cancelaEdicao()}>Cancelar</button>
                        </div>
                        :
                        <button>Salvar</button>

                }
            </form>

            <hr />

            <h2> Filtros </h2>
            <p>Pesquisar pagamento <input onChange={e => alteraInputPesquisaPagamento(e.target.value)} /> <button onClick={pesquisaPagamento}>Pesquisar</button> </p>
            <p>Pesquisar observação <input onChange={e => alteraInputPesquisaObsevacao(e.target.value)} /> <button onClick={pesquisaObservacao}>Pesquisar</button> </p>
            <p>Pesquisar data <input type="date" onChange={e => alteraInputPesquisaData(e.target.value)} /> <button onClick={pesquisaData}>Pesquisar</button> </p>
            <p>Pesquisar pelo ID do usuario <input onChange={e => alteraInputPesquisaIdUsuario(e.target.value)} /> <button onClick={pesquisaIdUsuario}>Pesquisar</button> </p>
            <p>Pesquisar pelo ID do produto <input onChange={e => alteraInputPesquisaIdProdutos(e.target.value)} /> <button onClick={pesquisaIdProduto}>Pesquisar</button> </p>
            <p>Filtrar por maiores vendas  <button onClick={pesquisaMaiorVenda}>Pesquisar</button> </p>
            <p>Filtrar por vendas de hoje <button onClick={pesquisaVendasHoje}>Pesquisar</button> </p>

            <hr />

            <table class="table" >
                <tr>
                    <td>#</td>
                    <td>Cliente</td>
                    <td>Produtos</td>
                    <td>Quantidade</td>
                    <td>Forma de pagamento</td>
                    <td>observação</td>
                    <td>Data</td>
                    <td>Ações</td>
                </tr>

                {
                    listaVendas.length == 0 ?
                        <p>Carregando</p>
                        :
                        listaVendas.map(
                            (item, index) => <tr>
                                <td> {index + 1} </td>
                                <td> {item.id_usuario.nome} </td>
                                <td> {item.id_livro.nome} </td>
                                <td> {item.quantidade} </td>
                                <td> {formataPagamento(item.pagamento)} </td>
                                <td> {item.observacao} </td>
                                <td> {formataData(item.created_at)} às {formataHoras(item.created_at)} </td>
                                <td> <button onClick={() => location.href = "/vendas/" + item.id}>Visualizar</button> <button onClick={() => editar(item)}>Editar</button> <button onClick={() => excluir(item.id)}>Excluir</button> </td>
                            </tr>
                        )

                    //ITEM no botao editar para passar todas as informações alem do id
                }

            </table>

        </div >


    );
}

export default Vendas;