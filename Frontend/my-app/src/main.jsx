import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import App from './App.jsx'
import Form from './Form'
import Form2 from './form2.jsx'
import Received from './Received.jsx'
import RegisterForm from '../Registerform.jsx'
import LoginForm from './Loginform.jsx'
import Myapplications from './Applied.jsx'

function Main() {
  const [data, setData] = useState([])

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App data={data} setData={setData} />} />
        <Route path="/form" element={<Form />} />
        <Route path="/form2" element={<Form2 data={data} setData={setData} />} />
        <Route path="/Received" element={<Received />} />
        <Route path="/Register" element={<RegisterForm />} />
        <Route path="/Login" element={<LoginForm />} />
        <Route path="/Myapplications" element={<Myapplications />} />
      </Routes>
    </BrowserRouter>
  )
}

export default Main;
