'use client'
import { useEffect, useState } from "react";
import "./flores.css"
import Autenticacao from "../autenticacao/page";

function flores() {

    const [autenticado, alteraAutenticado] = useState(false)

    const [exibeListagem, alteraExibeListagem] = useState(true)

    const [nome, alteraNome] = useState("")
    const [cor, alteraCor] = useState("")
    const [quantidade, alteraQuantidade] = useState()

    const [floresOrientais, alteraFloresOrientais] = useState([
        {
            nome: "Flor de Lótus",
            cor: "Rosa",
            especie: "Nelumbo nucifera",
            regiao: "Índia"
        },
        {
            nome: "Sakura",
            cor: "Rosa claro",
            especie: "Prunus serrulata",
            regiao: "Japão"
        },
        {
            nome: "Crisântemo",
            cor: "Amarelo",
            especie: "Chrysanthemum morifolium",
            regiao: "China"
        },
        {
            nome: "Peônia",
            cor: "Vermelho",
            especie: "Paeonia lactiflora",
            regiao: "China"
        },
        {
            nome: "Orquídea Cymbidium",
            cor: "Branco",
            especie: "Cymbidium ensifolium",
            regiao: "Sudeste Asiático"
        },
        {
            nome: "Camélia",
            cor: "Vermelho",
            especie: "Camellia japonica",
            regiao: "Japão"
        },
        {
            nome: "Magnólia",
            cor: "Branco",
            especie: "Magnolia denudata",
            regiao: "China"
        },
        {
            nome: "Azaleia",
            cor: "Rosa",
            especie: "Rhododendron indicum",
            regiao: "Japão"
        },
        {
            nome: "Íris Japonesa",
            cor: "Roxo",
            especie: "Iris ensata",
            regiao: "Japão"
        },
        {
            nome: "Glicínia",
            cor: "Lilás",
            especie: "Wisteria floribunda",
            regiao: "Japão"
        }
    ])

    function Salvar(e) {
        e.preventDefault()

        const objeto = {
            nome: nome,
            cor: cor,
            especie: quantidade,
            regiao: null
        }

        //listaFlores.push(objeto)
        alteraFloresOrientais(floresOrientais.concat(objeto))
    }

    useEffect( () => {
    
            const logado = localStorage.getItem("logado")
            if(logado == "true"){
                alteraAutenticado(true)
            }
    
        }, [] )

    return (
        <div>

            <br />

            <h1> 🌸 Lista de flores orientais 🌸 </h1>
            <hr />

            <button onClick={ () => alteraExibeListagem (true) }>Listagem</button>

            {
                autenticado == true ?
                    <button onClick={ () => alteraExibeListagem (false) }>Adicionar</button>
                :
                <p></p>
            }


            {
                exibeListagem == true ?
                    <table>
                        <thead>

                            <tr>
                                <th> Nome </th>
                                <th> Cor </th>
                                <th> Especie </th>
                                <th> Região </th>
                            </tr>

                        </thead>
                        <tbody>
                            {
                                floresOrientais.map(
                                    item => <tr key={item}>
                                        <td scope="row">{item.nome}</td>
                                        <td>{item.cor}</td>
                                        <td>{item.especie}</td>
                                        <td>{item.regiao}</td>
                                    </tr>
                                )
                            }
                        </tbody>
                    </table>
                    :
                    <form onSubmit={Salvar}>

                        <p>Digite o nome da flor: </p>
                        <input onChange={e => alteraNome(e.target.value)} />
                        <p>Digite a cor da flor: </p>
                        <input onChange={cor => alteraCor(cor.target.value)} />
                        <p>Digite a quantidade: </p>
                        <input onChange={q => alteraQuantidade(q.target.value)} />


                        <br />
                        <button>Salvar</button>

                    </form>

            }

            <br />

        </div>
    );
}

export default flores;