
import React from 'react'
import { Link } from 'react-router-dom'
import Input from '../../Components/Input'
import Button from '../../Components/Button'
import './index.scss'

const Navbar = ({search,setSearch}) => {
  return (
    <nav className="navbar">

      <div className="logo">
        MOVIE<span>HUB</span>
      </div>

      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><a href="/movies">Movies</a></li>
        <li><Link to="/tv">TV Shows</Link></li>
        <li><Link to="/trending">Trending</Link></li>
        <li><a href="/mylist">My List</a></li>
      </ul>

      <div className="nav-right">
        <Input
          type="text"
          value={search}
          onChange={(e)=>setSearch(e.target.value)}
          placeholder="Search movies Here..."
        />

        <Button title={"Login"}>
          
        </Button>
      </div>

    </nav>
  )
}

export default Navbar
