import React from 'react'

const Navbar = () => {
  return (
  <div>
    <nav className='flex justify-between bg-pink-300 text-white py-5 m-2 rounded-md font-serif'>
        <div className="logo">
            <span className='font-bold text-3xl mx-8 text-violet-600'>iTask</span>
            </div>
      <ul className="flex gap-8 mx-10">
        <li className='cursor-pointer hover:font-bold transition-all text-2xl text-red-600'>Home</li>
        <li className='cursor-pointer hover:font-bold transition-all text-2xl text-red-600'>Your Task</li>
      </ul>
    </nav>
    </div>
   
  )
}

export default Navbar

