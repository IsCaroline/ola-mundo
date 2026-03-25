'use client'
import { useState } from "react";

function Estados() {

    //const nome = "Isabely :)"
    const [nome, alteraNome] = useState("")
    const [senha, setSenha] = useState("")
    const [email, setEmail] = useState("")

    function salvar(){
        alert("O nome é:"+nome+" o e-mail é: "+email+" e a senha é:"+senha)
    }

    return ( 
        <div>
        
            <h1> Programação em React com estados </h1>

            <p> Digite o seu nome: </p>
            <input onChange={e => alteraNome(e.target.value)}/>

            <p> Digite seu e-mail: </p>
            <input onChange={e => setEmail(e.target.value)}/>

            <p> Digite o sua senha: </p>
            <input type="password" onChange={e => setSenha(e.target.value)}/>

            <button onClick={salvar}> Salvar </button>

            <p> {} </p>
        </div>
     );
     /* 
     Dentro de Return somente html / codigos js devem estar dentro da função, mas fora do retun. 
     Diferençca de const, var e let.
     */
}

export default Estados;