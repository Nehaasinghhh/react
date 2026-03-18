import React from 'react'
const Query = () => {
  return (
    <div className='py-20 flex justify-center'>
      <div className='bg-gradient-to-r from-blue-400 to-blue-500
      text-white font-bold rounded-2xl p-12 text-center
      max-w-4xl w-full '> 
      <h2 className='text-3xl font-bold mb-4'>
        Ready to Steamline your Research Grant Process ?
      </h2>
      <p className='mb-8'> 
    join faculty members already using GrantFlow to submit 
    proposals,track reviews, and receive funding-all in one place.

      </p>

      <div className='flex justify-center gap-6'> 
      <button className='bg-green-500 px-6 py-3 rounded-lg
      font-medium hover:bg-green-600'>
        Submit Research Proposal 

      </button>

     <button className='bg-white text-blue-600 px-6 py-3 *:rounded-lg 
     font-medium'> 
     Login to Portal
     </button>
      </div>
        </div> 

    </div>
  )
} 

export default Query