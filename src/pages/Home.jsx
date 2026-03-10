import React from 'react'
import { Link } from 'react-router-dom'
import CountdownPage from '../CountdownTimer'

const Home = () => {
  return (
    <div>
 <div className='flex flex-col items-center justify-center text-center min-h-[80vh] space-y-6 p-6'>
    <h1 className='text-4xl md:text-6xl  font-extrabold text-blue-600'>TechCon 2026</h1>
    <p className='text-gray-600 max-w-xl'>
        A 2-day technology conference for developers, designers and tech founders.
    </p>
    <h2 className='text-2xl bg-yellow-400 text-black text-xs font-bold px-3 py-1 rounded-full shadow-yellow-300/70 shadow-lg '>
      📍Lagos, Nigeria
    </h2>
    <div className='text-xl text-gray-600 rounded-xl shadow-lg space-y-2'>
      <h2 className='text-xl font-bold'>Events starts in</h2>
      <CountdownPage />
    </div>

    <Link to = '/tickets' className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition">
    Book Ticket
    </Link>
</div>
   </div>
  )
}

export default Home