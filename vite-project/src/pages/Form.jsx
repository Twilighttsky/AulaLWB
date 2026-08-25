import React from 'react'
import { useState } from 'react'
import "./Form.css"

const Form = () => {
  const [nome, setNome] = useState("")
  const [assunto, setAssunto] = useState("")
  const [message, setMessage] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log("Enviando o formulário..")
    console.log(nome, assunto, message)
    setNome("")
    setAssunto("")
    setMessage("")
  }
  return (
   <main>
    <h2>Formulário de contato</h2>
     <form onSubmit={handleSubmit}>
      <fieldset>
        <legend>dados de mensagem</legend>
        <label>
          <span>Nome</span>
          <input type="text" name="nome" id="nome" placeholder='nome completo' onChange={(e) => setNome(e.target.value)} value={nome} />
        </label>

        <label>
          <span>assunto</span>
          <input type="text" name="assunto" id="assunto" placeholder='assunto da mensagem' onChange={(e) => setAssunto(e.target.value)} value={assunto}/>
        </label>
      <label>
        <span>Mensagem</span>
        <textarea name="message" id="message" cols="30" rows="10" onChange={(e) => setMessage(e.target.value)} value={message}></textarea>
      </label>
      </fieldset>

      <button type="submit">enviar</button>
     </form>
   </main>
  )
}

export default Form