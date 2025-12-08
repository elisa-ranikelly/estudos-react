import React from "react";

function SayMyName (props) {

  return (
    <div>
        <p>Olá {props.nome}, tudo bem?</p>
    </div>
  )
}

export default SayMyName;
