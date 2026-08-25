import React from 'react'
import {Link} from 'react-dom'
import "./NavBar.css"
const NavBar = () => {
  return (
    <nav>
      <Link to="/">Home</Link>
      <Link to="/contato">Contato</Link>

    </nav>
  )
}

export default NavBar