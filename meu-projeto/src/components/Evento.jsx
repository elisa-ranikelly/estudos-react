import React from "react";

function Evento (){

    function cliqueBotao(){
        alert("Evento ativado!")
    }

    return (
        <div>
            <h1>Testando eventos</h1>
            <p>Clique no botão para disparar o evento</p>
            <button onClick={cliqueBotao}>Ativar</button>
        </div>
    )
}

export default Evento;