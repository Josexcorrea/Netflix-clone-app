import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Navbar = () => {
  const { user, logout } = useAuth()

  const handleLogout = async () => {
    try {
      await logout()
    } catch (err) {
      console.error('Logout failed:', err.message)
    }
  }

  return (
    <div className= 'flex items-center justify-between p-4 z-[100] w-full absolute'>
        <Link to='/'>
          <h1 className= 'text-red-600 text-4xl font-bold cursor-pointer'>NETFLIX</h1>
        </Link>
        <div>
            {user ? (
              <>
                <span className='text-white pr-4'>{user.email}</span>
                <button 
                  onClick={handleLogout}
                  className= 'bg-red-600 px-6 py-2 rounded cursor-pointer text-white hover:bg-red-700 transition-colors'
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to='/login'>
                  <button className= 'text-white pr-4'>Sign In</button>
                </Link>
                <Link to='/signup'>
                  <button className= 'bg-red-600 px-6 py-2 rounded cursor-pointer text-white hover:bg-red-700 transition-colors'>Sign Up</button>
                </Link>
              </>
            )}
        </div>
    </div>
  )
}

export default Navbar