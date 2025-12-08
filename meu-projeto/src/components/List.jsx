import React from "react";
import Item from "./Item";

function List () {
  return (
    <>
        <h1>Minha lista</h1>
        <ul>
            <Item marca="Nike" lancamento={2000}/>
            <Item marca="Adidas" lancamento={2000}/>
            <Item marca="Puma" lancamento={2000}/>
        </ul>      
    </>
  )
}

export default List
