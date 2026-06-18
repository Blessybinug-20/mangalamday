import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div>
        <nav class="bg-red-100 text white p-2 flex items-center" >
            <h5 class="text-xl flex-grow">Newapp</h5> 
            <Link to="/login">
            <button class="bg-white text-blue-600 px-2 py-1 rounded">Login</button></Link>&nbsp;&nbsp;
            <Link to="/">
            <button class="bg-white text-blue-600 px-2 py-1 rounded">Signup</button>
            </Link>&nbsp;&nbsp;
            <Link to="/tab">
            <button class="bg-white text-blue-600 px-2 py-1 rounded">Table</button></Link>&nbsp;&nbsp;
             <Link to="/state">
            <button class="bg-white text-blue-600 px-2 py-1 rounded">State</button>
            </Link>&nbsp;&nbsp;
             <Link to="/count">
            <button class="bg-white text-blue-600 px-2 py-1 rounded">Counter</button></Link>&nbsp;&nbsp;
             <Link to="/card">
            <button class="bg-white text-blue-600 px-2 py-1 rounded">Product</button></Link>
            </nav>
    </div>
  )
}

export default Navbar