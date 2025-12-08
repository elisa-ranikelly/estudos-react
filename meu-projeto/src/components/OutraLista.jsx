import React from "react";
import {useState} from "react";

function OutraLista() {

    const [itens, setItens] = useState(["Elisa", "Maria", "João"]);


  return (
    <>
      <h3>Lista de coisas:</h3>
      {itens.length > 0 ? (
        itens.map((item, index) => (
         <p key={index}>{item}</p>
      ))) : (
        <p>Não há itens na lista!</p>
      )}
      
    </>
  )
}

export default OutraLista
