import React from 'react'
import logo from '../assets/hero.png'
import './Header.css'
import NavBar from './NavBar'
const Header = () => {
  return (
    <header>
        <img src={logo} alt="logo hero" />
        <h1>Exercicio 2 - React JS</h1>
        

    </header>
  )
}

export default Header