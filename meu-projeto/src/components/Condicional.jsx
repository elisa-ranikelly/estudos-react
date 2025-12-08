import React from "react";
import { useState } from "react";

function Condicional() {

    const [email, setEmail] = useState("");
    const [userEmail, setUserEmail] = useState("");

    function enviarEmail(event) {
        event.preventDefault();

        if(email === "") {
            alert("Por favor, digite um e-mail válido");
        }

        setUserEmail(email);
        
    }

    function limparEmail(event) {
        event.preventDefault();
        setUserEmail("");
    }

    return (

        <section>
            <h2>Cadastre o seu e-mail</h2>
            <form>
                <input type="email" placeholder="Digite seu e-mail..." onChange={(event) => setEmail(event.target.value)}/>
                <button type="submit" onClick={enviarEmail}>Enviar e-mail</button>

                {userEmail && (
                    <div>
                        <p>O e-mail do usuário é: {userEmail}</p>
                        <button onClick={limparEmail}>Limpar</button>
                    </div>
                )}
            </form>
        </section>

    )

}
export default Condicional;