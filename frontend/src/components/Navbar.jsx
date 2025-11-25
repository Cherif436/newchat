import React from 'react'
import { Link } from 'react-router-dom'
import { useAuthStore } from '../store/useAuthStore'
import { MessageSquare } from 'lucide-react'

const Navbar = () => {
  const { logout, authUser } = useAuthStore()

  return (
    <div className='flex shadow-sm bg-base-100'>
      <div className='flex-1'>
        <Link to="/" className='flex items-center gap-2.5 hover:opacity-80 transition'>
          <div className="flex items-center justify-center bg-blue-100 rounded-lg w-9 h-9">
            <MessageSquare className="w-5 h-5 text-blue-600" />
          </div>
          <h1 className="text-lg font-bold text-gray-800">Chat</h1>
        </Link>
      </div>
      {authUser && (<div className='flex-none'>
        <div className='flex dropdown dropdown-end'>
          <div tabIndex={0} role='button' className='btn btn-ghost btn-circle avatar'>
            <div className='w-10 rounded-full'>
              <img src={authUser?.profilePic || "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"} alt='Tailwind CSS' />
            </div>
          </div>
          <ul tabIndex="-1" className='flex gap-3 p-2 mt-3 shadow menu menu-sm dropdown-content bg-base-100 rounded-box z-1 w-52'>
            <li>
              <Link to="/profile" className='justify-between'>Profile</Link>
            </li>
            <li>
              <p onClick={logout}>Logout</p>
            </li>
          </ul>
        </div>
      </div>)}
    </div>
  )
}

export default Navbar
