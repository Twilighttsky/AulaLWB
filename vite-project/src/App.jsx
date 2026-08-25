import './App.css'
import React from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Form from './pages/Form'
import {BrowserRouter, Routes, Route} from 'react-router-dom'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <BrowserRouter>
      
       <Header />
       <Footer/>

       <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/contato' element={<Form />} />
       </Routes>
    </BrowserRouter>
      </>
    
  )
}

export default App
