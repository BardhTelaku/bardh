import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar'
import Home from './components/Home'
import About from './components/About'
import Contact from './components/Contact'
import Product from './components/Product'
import Blog from './components/Blog'
import useFetch from './components/useFetch'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom' 

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Router>
        <Navbar />
        <Routes>
        <Route exact path='/' element={<Home />} />
        <Route exact path='/about' element={<About />} />
        <Route exact path='/contact' element={<Contact />} />
        </Routes>
      </Router>
    </>
  )
}

export default App
