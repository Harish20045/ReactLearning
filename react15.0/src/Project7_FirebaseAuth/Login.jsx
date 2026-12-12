import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {auth} from './firebase'
import { signInWithEmailAndPassword } from 'firebase/auth'
import './Global.css'

const Login = () => {

    const[email,setEmail] = useState("")
    const [password,setPassword] = useState("")
    const navigate = useNavigate()

    async function handleSubmit(e){
      try {
        e.preventDefault()
        const res = await signInWithEmailAndPassword(auth,email,password)
        let tokenId = res.user.uid
        localStorage.setItem("user",tokenId)
        console.log(res)
        navigate('/home')
        alert("Sucessfully LogIn")
      } catch (error) {
        alert("Wrong Credential Bro")
      }
    }

  return (
    <div className='main'>
        <form onSubmit={handleSubmit}>
            <h1>Login Here</h1>
            <input onChange={(e)=>setEmail(e.target.value)} type='email'  name="email" placeholder='Enter Your Email'/>
            <input onChange={(e)=>setPassword(e.target.value)} type='password'  name="password" placeholder='Enter Your Password'/>
            <button>Login</button>
            <input type='reset' value={"Reset"}/>
        </form>
    </div>
  )
}

export default Login