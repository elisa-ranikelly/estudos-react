import React from "react";


function SeuNome({setNome}) {

  return (
    <div>
      <h1>State Lift</h1>
      <form>
        <input type="text" placeholder="Digite seu nome" onChange={(event => setNome(event.target.value))}/>
      </form>
    </div>
  )
}

export default SeuNome
