import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Login from './components/Login'
import Signup from './components/Signup'
import Navbar from './components/Navbar'
import { Route, Routes } from 'react-router-dom'
import Table from './components/Table'
import StateBasics from './components/StateBasics'
import Counter from './components/Counter'
import Product from './components/Product'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar />
      <Routes>
        <Route path='/login' element={<Login/>}/>
        <Route path='/'element={<Signup/>}/>
        <Route path='/tab'element={<Table/>}/>
        <Route path='/state'element={<StateBasics/>}/>
        <Route path='/count'element={<Counter/>}/>
        <Route path='/card'element={<Product/>}/>

        
      </Routes>
      
      
      
    </>
  )
}

export default App
