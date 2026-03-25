'use client'

import supabase from "@/app/conexao/supabase";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

function consultaVendas() {

    const params = useParams()
    //parmetros

    const [listaVendas, alteraListaVendas] = useState([])

    async function buscaVenda() {

        const { data, error } = await supabase
            .from('vendas')
            .select(`
                *,
                id_usuario (*),
                id_livro (*)
            `)
            .eq('id', params.id)

        alteraListaVendas(data)
    }

    function formataData(data) {
        let data_formatada = new Date(data)
        data_formatada = data_formatada.toLocaleDateString()
        return data_formatada
    }

    useEffect(() => {
        buscaVenda()
    }, [])

    return (

        <div>

            <h1>Cosulta de vendas</h1>
            <hr />

            {
                listaVendas.map(
                    item =>
                        <div>

                            <p><strong>ID da venda: </strong>{item.id}</p>
                            <p><strong>Comprador: </strong>{item.id_usuario.nome}</p>
                            <p><strong>Produto: </strong>{item.id_livro.nome}</p>
                            <p><strong>Quantidade: </strong>{item.quantidade}</p>
                            <p><strong>Data da compra: </strong>{formataData(item.created_at)}</p>

                        </div> 
                )
            }

        </div>

    );
}

export default consultaVendas;