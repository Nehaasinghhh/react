
import React from 'react'
const Features = [
  {
    title: "Structured Submission",
    desc: "A guided, step-by-step proposal submission form ensures all required fields."
  },
  {
    title: "Expert Review",
    desc: "Reviewers evaluate submissions and provide feedback."
  },
  {
    title: "Transparency",
    desc: "Track proposal progress at every stage."
  },
  {
    title: "Role-based Access",
    desc: "Faculty,Reviewers, and Superadmins each have dedicated dashboards with permission tailored to their responsibility."
   
    
  }, 
  {
    title:"Faster Processing ",
    desc:"Digital workflow eliminate paper based delays reducing the average grant review cycle from months to weeks."

  },
{
  title:" Transparent Audit Trail",
  desc:"Every action- submission,screening decision,reviewer assignment,evaluation - is logged with timestamps for full accountability."
},

];

const Support  = () =>{
return (
  <div className='py-20 px-10
  bg-gray-50'>
    <div className='text-center mb-16'>
      <p className='text-sm text-gray-500 uppercase'>
        platform feature </p>
        <h1 className='text-4xl font-bold text-center 
        upppercase'>
           Built to suppport academic research 
            </h1>
            <br/>
        <p className='text-sm text-center text-gray-500'> 
          Every feature is design to serve the specific need of university research 
          grant management.
        </p>
       </div>

      <div className='grid md:grid-cols-3 gap-9 max-w-6xl mx-auto'> 
        {
          Features.map ((item,index) => 
          (
         <div key ={ index } className='bg-white p-6 rounded-xl 
         shadow hover:shadow-lg transition'> 
         <h3 className='font-semibold text-lg mb-2'>
          {item.title}  </h3>
          <p className='text-gray-500 text-sm '>{item.desc}
             </p>
         
         </div> 
          )
        )
        }
           
      </div>
       </div>
);
};
export default Support