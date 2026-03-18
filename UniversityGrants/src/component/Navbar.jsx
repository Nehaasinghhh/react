import React from 'react'

const Navbar =()=>
{
  return(
    <div className='bg-gradient-to-r from-blue-700 to-blue-600
     text-white flex justify-between
    items-center px-10 py=4'>
      <h1 className='text-xl font-bold tracking tracking-wide'>
        UNIVERSITY GRANT
       
        <p className='text-xs tracking-widest text-blue-200'> APPROVAL SYSTEM</p>
       </h1>
      
      <button className='bg-white text-blue-700
      px-4 py-2 rounded-lg font-medium hover:bg-gray-10'> 
      Login to portal
      </button>
    </div>
  );
}

export default Navbar
