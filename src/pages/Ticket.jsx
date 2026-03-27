import React from 'react'
import { Link } from 'react-router-dom'
import { StarIcon } from '@heroicons/react/24/solid'
const Ticket = () => {

  
  return (
    <div>
      <div className=' grid  grid-cols-1 gap-5  place-items-center  mt-10 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 '>
         <div className='bg-gray-400 w-full hover:shadow-xl hover:-translate-y-2 transition p-6 rounded-2xl shadow-md duration-300 md:w-80 border-t-4 border-blue-500'>
          <h2 className='text-2xl font-bold text-blue-600'>Regular</h2>
          <p className='text-2xl font-extrabold mt-2 '>
            NGN 15,000 
          </p>
          <ul className='mt-4 space-y-2 text-gray-600'>
            <li>✔️Access to main session</li>
            <li>✔️Free refreshment</li>
            <li>✔️Event badge</li>
          </ul>
         </div>
         <div className='bg-purple-600  text-white rounded-2xl shadow-2xl shadow-purple-500/50 w-full scale-105 transition p-6 relative md:w-80 hover:shadow-purple-400/80  duration-300 '>

          <span className='absolute -top-3 right-4 bg-yellow-400 text-black text-xs font-bold px-3 py-1 rounded-full shadow-yellow-300/70 shadow-lg'>MOST POPULAR</span>
           <h2 className='text-2xl font-bold text-blue-600'>
            <StarIcon className ='w-6 h-6 text-yellow-400'/> VIP
           </h2>
          <p className='text-2xl font-extrabold mt-2 '>
            NGN 40,000 
          </p>
          <ul className='mt-4 space-y-2 text-gray-600'>
            <li>✔️Front-row seating</li>
            <li>✔️Meet & greet</li>
            <li>✔️Free merch</li>
            <li>✔️VIP lounge</li>
          </ul>
         </div>
                  <div className='bg-gray-400  w-full hover:shadow-xl hover:-translate-y-2 transition p-6 rounded-2xl shadow-md duration-300 md:w-80 border-t-4 border-green-500'>

          <h2 className='text-2xl font-bold text-blue-600'>Student</h2>
          <p className='text-2xl font-extrabold mt-2 '>
            NGN 8,000 
          </p>
          <ul className='mt-4 space-y-2 text-gray-600'>
            <li>✔️Access to session</li>
            <li>✔️Digital certificate</li>
            <li>✔️Networking session</li>
          </ul>
         </div>

      </div>
       <div className='flex justify-center items-center mt-10'>
         <Link to = '/tickets' className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition ">
    Book Ticket
    </Link>
       </div>
    </div> 
  )
}

export default Ticket