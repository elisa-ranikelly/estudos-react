import React from "react";
import { useState } from "react";

function Form () {
    
    function cadastrarUser (event) {
        event.preventDefault();
        alert("Usuário cadastrado")  
    }

    const [name, setName] = useState("");
    const [password, setPassword] = useState("");

    return (
        
            <section>
                <form onSubmit={cadastrarUser}>
                    <h1>Cadastro</h1>
                    <div>
                        <input type="text" placeholder="Digite seu nome" onChange={(event) => setName(event.target.value)}/>
                    </div>
                    <div>
                        <input type="password" placeholder="Digite sua senha" onChange={(event) => setPassword(event.target.value)}/>
                    </div>
                    <div>
                        <input type="submit" value="Cadastrar" />
                    </div>
                </form>
            </section>
        
        
    )
}

export default Form;