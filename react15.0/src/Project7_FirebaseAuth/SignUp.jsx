import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {auth} from './firebase'
import { createUserWithEmailAndPassword } from 'firebase/auth'
import './Global.css'

const SignUp = () => {

    const[email,setEmail] = useState("")
    const [password,setPassword] = useState("")
    const navigate = useNavigate()

    async function handleSubmit(e){
        e.preventDefault()
        const res = await createUserWithEmailAndPassword(auth,email,password)
        console.log(res.user.uid)
        navigate('/login')
        alert("Sucessfully Registered")
    }

  return (
    <div className='main'>
        <form onSubmit={handleSubmit}>
            <h1>SignUp Here</h1>
            <input onChange={(e)=>setEmail(e.target.value)} type='email'  name="email" placeholder='Enter Your Email'/>
            <input onChange={(e)=>setPassword(e.target.value)} type='password'  name="password" placeholder='Enter Your Password'/>
            <button>Signup</button>
            <input type='reset' value={"Reset"}/>
        </form>
    </div>
  )
}

export default SignUp