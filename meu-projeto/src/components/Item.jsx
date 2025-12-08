import React from "react";

function Item ({marca, lancamento}) {
  return (
    <>
      <ul>
        <li>{marca} - {lancamento}</li>
      </ul>
    </>
  )
}

export default Item
