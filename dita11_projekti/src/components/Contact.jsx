import React from 'react'
import './Contact.css'

function Contact() {
  return (
    <div>
        <form>
            <h1>Contact</h1>
            <p class="b1">Email:<input type="Text"/></p>
            <br />
            <h1>Or:</h1>
            <p class="b1">Number:<input type="Text"/></p>
            <p class="b1">Message:<input type="type"/></p>
            <button >Kliko</button>
        </form>
    </div>
  )
}

export default Contact