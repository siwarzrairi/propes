
import React from 'react'
import NavBar from './components/NavBar'
import { Container, Navbar, NavDropdown } from 'react-bootstrap'
import PlayerListe from './components/PlayerListe'

const App = () => {
  return (
    <>
      <Navbar/>
      <PlayerListe/>
    </>
  ) 
}

export default App
