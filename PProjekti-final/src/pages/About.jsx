import React from "react";
import "../styles/about.css";

function About() {
  return (
    <div className="about-page">
      <h1>About MovieApp</h1>
      <p>
        MovieApp is a simple project built with React. It loads movies from a
        local JSON file and displays them in a clean and fast interface.
      </p>

      <h2>Features</h2>
      <ul>
        <li>View trending movies</li>
        <li>Search movies instantly</li>
        <li>Simple and clean UI</li>
      </ul>
    </div>
  );
}

export default About;
