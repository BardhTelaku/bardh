import React from "react";
import "../styles/contact.css";

function Contact() {
  return (
    <div className="contact-page">
      <h1>Contact Us</h1>

      <form className="contact-form">
        <input type="text" placeholder="Your name" required />
        <input type="email" placeholder="Your email" required />
        <textarea placeholder="Your message..." required />
        <button type="submit">Send</button>
      </form>
    </div>
  );
}

export default Contact;
