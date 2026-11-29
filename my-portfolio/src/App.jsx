import { useState } from 'react'
import Hero from './sections/Hero'
import Header from './components/Header'
import List from './components/List'
import Container from './components/Container'
import Home from './sections/Home'

function App() {

  return (
    <Hero>
      <Header>
        <List>Home</List>
        <List>About</List>
        <List>Services</List>
        <List>Projects</List>
        <List>Contacts</List>
      </Header>
      <Container>
        <Home/>
      </Container>
    </Hero>
  )
}

export default App
