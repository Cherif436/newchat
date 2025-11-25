import React, { useState } from 'react'
import { useAuthStore } from '../store/useAuthStore'
import { Link } from 'react-router-dom'

const Login = () => {
  const { login, isLoggingIn } = useAuthStore()
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    await login(formData)
  }

  return (
    <div className='flex items-center justify-center mt-12'>
      <div className='flex flex-col justify-center w-full px-6 py-8 text-sm text-white border max-w-80 rounded-xl border-slate-700 bg-slate-900'>
        <h2 className="text-2xl font-semibold">Sign In</h2>
        <p className="mt-1 text-slate-300">Signin to your account</p>
        <form onSubmit={handleSubmit} className='mt-8'>
          <label htmlFor='email' className='block mb-1 font-medium text-slate-300'>Email address</label>
          <input type='email' id='email' name='email' value={formData.email} onChange={handleChange} placeholder='xyz@gmail.com' className='w-full p-2 mb-3 transition border rounded-md bg-slate-900 border-slate-700 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500' />
          <label htmlFor='password' className='block mb-1 font-medium text-slate-300'>Password</label>
          <input type='password' id='password' name='password' value={formData.password} onChange={handleChange} placeholder='******' className='w-full p-2 mb-3 transition border rounded-md bg-slate-900 border-slate-700 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500' />
          <button type='submit' className='w-full mt-4 px-4 py-2.5 font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500'>
            {isLoggingIn ? "Loading..." : "Login"}
          </button>
        </form>
        <p>
          Don't Have an account ?{" "}
          <Link to="/signup" className='text-blue-500'>Sign up</Link>
        </p>
      </div>
    </div>
  )
}

export default Login
