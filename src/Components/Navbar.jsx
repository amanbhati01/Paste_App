import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className="flex justify-between items-center p-4 bg-gray-900 text-white shadow-md">
  <h1 className="text-xl font-bold">📋 MyPaste</h1>
  <div className="flex gap-15 ">
    <NavLink to="/" className="hover:text-blue-400">Home</NavLink>
    <NavLink to="/pastes" className="hover:text-blue-400">Pastes</NavLink>
  </div>
</div>
  )
}

export default Navbar