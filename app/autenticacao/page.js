'use client'
import { useState } from "react";
/* pra que o import funcione é importante que em "const []...= useState" nesse usestate é preciso das enter! ou tab 

1. criar a const (tab no usestate para importar)
2. onchance nos input / e (evento)
3. onsub,it no form ou botao (depende). chama a funcao
4. criar a funcao abaixo das cont
5. e.preventDefault() para a pagina nao ser atualizada
6. criar dentro da funcao, a const objeto
7. o objeto tem o msm nome da const

*/

function Autenticacao() {

    const [email, alteraEmail] = useState("")
    const [senha, alteraSenha] = useState("")

    const [autenticado, alteraAutenticado] = useState(false)

    function autenticar(e){
        e.preventDefault()

        const objeto = {
            email: email,
            senha: senha
        }

        console.log(objeto)
        // length: comprimento, n caracteres. if para validacao
        // manipulacao de string *estudar*
        if(objeto.email.length < 3){
            alert("email muito curto")
            return
        }

        if(objeto.email.length > 100){
            alert("email muito longo")
            return
        }

        if(objeto.email.includes("@") == false || objeto.email.includes(".") == false){
            alert("O email deve ter um @ e um ponto")
            return
        }

        if(objeto.email == "admin@admin.com" && objeto.senha =="123123"){
            //alert("Parabéns! você foi conectado com sucesso!")
            alteraAutenticado(true)
        } else{
            alert("Email ou senha inválidos...")
        }

    }

    return ( 
        <div>

        <h1>Login</h1>
        <hr/>

        <form onSubmit={autenticar}>

            <p>Digite seu email:</p>
            <input onChange={e => alteraEmail(e.target.value)} />
            <p>Digite sua senha: </p>
            <input onChange={e => alteraSenha(e.target.value)} type="password" />

            <br/>
            <button>Entrar</button>

        </form>

        <hr/>

        {
            // OPERADOR TERNÁRIO * autenticado == true? <div><div/> : <p></p> / DIV para retornar 1 coisa e n 3
            autenticado == true ?  // como se fosse um if
                <div> 
                    <h1>Painel administrativo</h1>
                    <p>Você está logado lindamente c: </p>
                    <button onClick={ () => alteraAutenticado (false) } >Sair</button>
                </div>
            : //else
                <p>Você ainda nâo esta logado...</p>
        }

        </div>
    );
}

export default Autenticacao;