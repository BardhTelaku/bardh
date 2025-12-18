import React from 'react'



function Home() {

    const name = Bardh

    const fun =() => {
        console.log("This is a function inside Home components");
    }

    const fun2 = (x) => {
        console.log("Hello: " + x);
        vonsole.log(`Hello: ${x}`);
    }

    const shuma = (x,y) => {
       return (x,y);

    }

  return (
    <>
    <h1> Home page</h1>
    <p> Welcome, {name}!</p>
    <p>{fun()}</p>
    <button onClick={() => fun()}>Kliko</button>
    <button onClick={() => fun2("Bardh")}>Kliko2</button>
    <hr />
    <p>Shuma eshte: {shuma(5, 10)}</p>
    <button onClick={() => shuma("5, 10")}>Kliko2</button>
    </>

)
}

export default Home