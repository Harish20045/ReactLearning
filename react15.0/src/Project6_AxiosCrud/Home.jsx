import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'

const Home = () => {
    const[data,setData] = useState([])

    useEffect(()=>{
        axios.get('http://localhost:3000/user')
        .then((res)=>setData(res.data))
    })

    function handleDelete(id){
        axios.delete(`http://localhost:3000/user/${id}`)
        .then(res=>console.log(res))
        alert("Sucessfully Deleted")
    }

  return (
    <div className='Home'>
        <nav className='navbar'>
            <h1>Axios Crud</h1>
            <Link to={'/create'}><button>Add+</button></Link>
        </nav>

     <section className='data'>
        <table border={'1px'}>
            <thead>
                <tr>
                    <th>Id</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                {
                    data.map((item,index)=>{
                        return(
                            <tr key={item.id}>
                                <td>{item.id}</td>
                                <td>{item.name}</td>
                                <td>{item.email}</td>
                                <td>
                                    <Link to={`/edit/${item.id}`}><button>Edit</button></Link>
                                    <button onClick={()=>handleDelete(item.id)}>Delete</button>
                                </td>
                            </tr>
                        )
                    })
                }
            </tbody>
            <tfoot>
                <tr>
                    <td colSpan={'4'}>@Copywrite Sudesh</td>
                </tr>
            </tfoot>
        </table>
     </section>

    </div>
  )
}

export default Home