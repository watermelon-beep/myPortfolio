import { useState } from 'react'
import Hero from './sections/Hero'
import Header from './components/Header'
import List from './components/List'
import Container from './components/Container'
import Home from './sections/Home'
import About from './sections/About'
import Services from './sections/Services'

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
        <About />
        <Services />
      </Container>
    </Hero>
  )
}

export default App
