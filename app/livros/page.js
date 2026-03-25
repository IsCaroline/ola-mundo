'use client'

import { createClient } from '@supabase/supabase-js'
import { unauthorized } from 'next/navigation'
import { use, useEffect, useState } from 'react'

// Create a single supabase client for interacting with your database
const supabase = createClient('https://lpuvnexnhhozsijozoqo.supabase.co', 'sb_publishable_FcDmzz7mYl0bEVnvyhyWfg_Q3VNc8VV')


function Livros() {

    const [nome, alteraNome] = useState("")
    const [autor, alteraAutor] = useState("")
    const [editora, alteraEditora] = useState("")
    const [preco, alteraPreco] = useState()

    const [livros, alteraLivros] = useState([])

    async function buscar() {

        const { data, error } = await supabase
            .from('livros')
            .select()
        console.log(data)
        alteraLivros(data)
    }

    async function Salvar() {

        const objeto = {
            nome: nome,
            autor: autor,
            editora: editora,
            valor: preco.replaceAll(",", ".")
        }

        if (objeto.nome.length < 1) {
            alert("Nome inválido")
            return
        }

        if (objeto.autor.length < 3) {
            alert("Autor inválido")
            return
        }

        if (objeto.editora.length < 3) {
            alert("Editora inválida")
            return
        }

        const { error } = await supabase
            .from('livros')
            .insert(objeto)

        console.log(error)

        if (error == null) {
            alert("Livro cadastrado com sucesso!")
            alteraNome("")
            alteraAutor("")
            alteraEditora("")
            alteraPreco("")
            //location.reload()
        } else {
            alert("Dados inválidos, verifique os campos e tente novamente...")
        }

    }

    //useEffect chamado apenas ao iniciar a página, uma vez
    useEffect(() => {
        buscar()
    }, [])

    return (
        <div>
            <h1> Livros </h1>
            <p>Dados dos livros que vieram do banco</p>
            <hr />

            <p>Digite o nome do livro:</p>
            <input value={nome} onChange={e => alteraNome(e.target.value)} />
            <p>Digite o nome do autor:</p>
            <input value={autor} onChange={e => alteraAutor(e.target.value)} />
            <p>Digite o nome da editora:</p>
            <input value={editora} onChange={e => alteraEditora(e.target.value)} />
            <p>Digite o preço do livro:</p>
            <input value={preco} onChange={e => alteraPreco(e.target.value)} />
            <br />
            <br />
            <button onClick={Salvar}>Salvar livros</button>

            <br />
            <br />

            <ul>
                {

                    livros.length == 0 ?
                        <div class="spinner-border" role="status">
                            <span class="visually-hidden">Carregando...</span>
                        </div>
                        :

                        livros.map(
                            item => <li>Título: {item.nome} escrito por {item.autor} divulgado pela editora {item.editora} preço: R${item.valor}</li>
                        )
                }
            </ul>
        </div>
    );
}

export default Livros;