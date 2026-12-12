import React,{useEffect, useState} from 'react'
import { Link, useNavigate,useParams } from 'react-router-dom'
import axios from 'axios'

const Edit = () => {

    const[value,setValue] = useState({name:"", email:""})

    const navigate = useNavigate()

    const {id} = useParams()

   
    

    function handleChange(e){
        setValue({...value,[e.target.name]:e.target.value})
    }

    useEffect(()=>{
        axios.get(`http://localhost:3000/user/${id}`)
        .then((res)=>setValue(res.data))
    },[])

    function handleCreate(e){
        e.preventDefault()
        axios.put(`http://localhost:3000/user/${id}`,value)
        .then((res)=>console.log(res))
        alert("Sucessfully Edit")
        navigate('/')

    }

  return (
    <div className='create'>
        <form>
            <h1>Edit New Data</h1>
            <input value={value.name} name='name' onChange={handleChange} type='text' placeholder='Enter Your Name'/>
            <input value={value.email} name='email' onChange={handleChange} type='email' placeholder='Enter Your Email'/>
            <button onClick={handleCreate}>Edit</button>
            <Link to={'/'}><button>Back</button></Link>
        </form>
    </div>
  )
}

export default Edit