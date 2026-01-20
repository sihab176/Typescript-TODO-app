import React from 'react'

const Navbar = () => {
  return (
    <nav>
        <div className='flex justify-between items-center bg-gray-100 px-10 py-4 border-b border-gray-200'>
            <h1 className='text-2xl font-semibold text-orange-600'>Todo App</h1>
            <ul className='flex gap-5 items-center'>
                <li>Home</li>
                <li>About</li>
                <li>Contact</li>
            </ul>
            <button className='bg-orange-600 text-white px-4 py-2 rounded'>Sign In</button>
        </div>

    </nav>
  )
}

export default Navbar