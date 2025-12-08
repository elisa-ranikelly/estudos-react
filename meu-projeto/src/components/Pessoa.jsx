import React from "react";

function Pessoa ({nome, idade, profissao, fotos}) {

  return (
    <div>
        <img src={fotos} alt="Minha foto" />
        <h2>Nome: {nome}</h2>
        <p>Idade: {idade}</p>
        <p>Profissão: {profissao}</p>
    </div>
  )
}

export default Pessoa
