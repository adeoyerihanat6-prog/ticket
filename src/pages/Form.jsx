import React from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useState } from 'react'

const Form = () => {
  const navigate = useNavigate()

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  

  const [error , setError] = React.useState({
    name:"",
    email:"",
    phone:""
  })

  

  const Data = () => {
    const name = document.getElementById("name").value
    const email = document.getElementById("email").value
    const phone = document.getElementById("phone").value

    const data = {
      name: name,
      email: email,
      phone: phone
    }

    localStorage.setItem("bookingDetails", JSON.stringify(data)) 
  }

  function validate() {
    let newError = { name: "", email: "", phone: "" };

    if (name.trim() === "" ) {
      newError.name = "Name is required."
    } else if (name.trim().length < 3) {
      newError.name = "Name must be at least 3 characters."
    }
    if (email.trim() === "") {
      newError.email = "Email is required."
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newError.email = "Email is invalid."
    }
    if (phone.trim() === "") {
      newError.phone = "Phone number is required."
    } else if (phone.trim().length !== 11 || !/^\d+$/.test(phone)) {
      newError.phone = "Phone number must be 11 digits."
    }
    setError(newError)
    return Object.values(newError).every(error => error === "")
  }
  
  
  return (
    <div>
      <h1 className='text-4xl font-bold text-center mt-10'>Payment Form</h1>
      <p className='text-gray-600 text-center mt-4'>
        Please fill in your details below.
      </p>

      <form className='max-w-md mx-auto mt-6 p-6 bg-white rounded-lg shadow-md'>

        <div className='mb-4'>
          <label className='block text-gray-700 mb-2' htmlFor='name'>Name</label>
          <input value={name} onChange={(e) => setName(e.target.value)} className='w-full px-3 py-2 border rounded-lg' type='text' id='name' placeholder='Enter your name'/>
          <p className="text-red-500">{error.name}</p>
        </div>

        <div className='mb-4'>
          <label className='block text-gray-700 mb-2' htmlFor='email'>Email</label>
          <input value={email} onChange={(e) => setEmail(e.target.value)} className='w-full px-3 py-2 border rounded-lg' type='email' id='email' placeholder='Enter your email'/>
          <p className="text-red-500">{error.email}</p>
        </div>

        <div className='mb-4'>
          <label className='block text-gray-700 mb-2' htmlFor='phone'>Phone Number</label>
          <input value={phone}  onChange={(e) => setPhone(e.target.value)} className='w-full px-3 py-2 border rounded-lg' type='tel' id='phone' placeholder='Enter your phone number'/>
          <p className="text-red-500">{error.phone}</p>
        </div>

        
          <button type='button'  onClick={() => {
           if (validate()) {
            Data()
            setTimeout(() => {
              localStorage.removeItem("bookingDetails")
              localStorage.removeItem("ticketData")
              localStorage.removeItem("total")
              localStorage.removeItem("quantity")
            }, 5000)
            navigate("/confirmation")
           
           }
          }} className="w-full bg-blue-600 text-white py-2 rounded-lg">
            Confirm Payment
           
          </button>

        

      </form>
    </div>
  )
}

export default Form