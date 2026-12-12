import React,{useState} from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'

const Create = () => {

    const[value,setValue] = useState({name:"", email:""})

    const navigate = useNavigate()

    function handleChange(e){
        setValue({...value,[e.target.name]:e.target.value})
    }

    function handleCreate(e){
        e.preventDefault()
        axios.post('http://localhost:3000/user',value)
        .then((res)=>console.log(res))
        alert("Sucessfully Added")
        navigate('/')

    }

  return (
    <div className='create'>
        <form>
            <h1>Create New Data</h1>
            <input name='name' onChange={handleChange} type='text' placeholder='Enter Your Name'/>
            <input name='email' onChange={handleChange} type='email' placeholder='Enter Your Email'/>
            <button onClick={handleCreate}>Create</button>
            <Link to={'/'}><button>Back</button></Link>
        </form>
    </div>
  )
}

export default Create