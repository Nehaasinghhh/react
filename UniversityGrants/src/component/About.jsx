import React from 'react'

const About =() => {
  return (
<div className=' text-center py-15'>
  <h2 className='text-4xl font-bold text-center 
        upppercase'>
    Choose your Portal
    </h2>
     <p className='text-sm mt-2 text-center text-gray-500'> 
          Each role has a dedicated entry point with tailored 
          access and feature
        </p>
  <div className='flex justify-center gap-6 mt-10'>
  <div className='flex justify-center gap-6 mt-10'>
    <div className='border p-6 rounded-lg w-60 shadow'>
      <h3 className='text-1xl font-semibold mb-4'>Faculty Portal  </h3>
      <p className="text-gray-500 text-sm mt-2">
    Submit proposals, track status, and manage your research grants.
    Sign up and sign in.     
  </p>
 <br/>

        <button className='bg-blue-600 text-white px-4
         py-2 rounded-2xl'>
          Faculty Login 
        </button>
        <p className="text-xs text-gray-400 mt-2">
    Sign up available for new faculty
  </p>
    </div>

  </div>

  <div className='flex justify-center gap-6 mt-10'>
    <div className='border p-6 rounded-lg w-60 shadow'>
      <h3 className='text-1xl font-semibold mb-4'> Reviewer Portal  </h3>
      <p className="text-gray-500 text-sm mt-2">
        Evalute assigned proposals,provide marks,and expert recommendations.
      </p>
      <br/>
        <button className='bg-blue-600 text-white px-4
         py-2 rounded-2xl'>
          Reviewer Login 
        </button>
        <p className="text-xs text-gray-400 mt-2">
    Sign in only - accounts managed by admin
  </p>
    </div>
    
  </div>


  <div className='flex justify-center gap-6 mt-10'>
    <div className='border p-6 rounded-lg w-60 shadow'>
      <h3 className='text-1xl font-semibold mb-4'>Superadmin Portal  </h3>
      <p className="text-gray-500 text-sm mt-2">
       Screen proposals,assign reviewers,and make final approval or 
       rejection decisions.
      </p>
      <br/>
        <button className='bg-blue-600 text-white px-4
         py-2 rounded-2xl'>
          Superadmin Login 
        </button>
        <p className="text-xs text-gray-400 mt-2">
    Sign in only - accounts managed by admin
  </p>
    </div>
    
  </div>
  </div>
</div>
  )
}

export default About