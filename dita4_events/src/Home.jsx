import React from 'react'
import './Home.css'

function Home() {

    const fun = () => {
        console.log("Hello word!!!");
    }

    const fun2 = () => {
        console.log("Hello " + name);
        console.log(`Hello ${name}`);
    }

    const style = {
        color: "pink",
        background: "grey",
        textAlign: "cemter",
        padding: "10px"
    } 
    

  return (
     <>
        <h1>Home page</h1>
        <p>{ fun() }</p>
        <button onClick={fun}>Kliko</button>
        <button onClick={() => fun2("Bardh")}>Kliko2</button>

        <h2 style={style}>Shkolla digjitale</h2>
        <p style={style}>Shkolla</p>
        <p className='text'>Prizren</p>
    </>
  )
}

export default Home