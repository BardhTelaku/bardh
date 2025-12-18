import React,{ useState} from 'react'

function About() {

    function About () {
        const [list, setList] = useState([
            {id: 1, name: "Bardh", age: 16, city: "Prizren"},
            {id: 2, name:"Arianit", age: 31, city: "Prishtin"},
            {id: 3, name: "Telaku", age: 17, city: "Pej"}
        ])
    }

  return (
    <>
    <h1>Welcome</h1>
    <div>
        {list.map((item) => (
            <div key={item.id}>
                <h2>{item.name}</h2>
                    <p>Age: {item.age}</p>
                        <p>City: {item.city}</p>
                        <hr />
                </div>
        ))}
    </div>
    </>
  )
}

export default About