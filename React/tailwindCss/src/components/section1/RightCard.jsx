import React from 'react'

const RightCard = () => {
  return ( 
    <div className='h-full w-80  rounded-4xl overflow-hidden relative ' > 

    <img className='h-full w-full object-cover' src="https://images.unsplash.com/photo-1649920679317-63b3ba99c9dd?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="" />

    <div className=' absolute top-0 left-0 h-full w-full  p-8 flex flex-col justify-between'>
         <h2 className='bg-white rounded-full text-2xl font-bold h-12 w-12 flex justify-center items-center'>1</h2>
         <div>
          <p className='text-xl leading-normal text-red-700'> Lorem ipsum dolor sit amet consectetur adipisicing elit. Provident, sed.</p>
          <div className=' flex justify-between'>
            <button className='bg-blue-600 text-red-700 font-medium px-8 py-3 rounded-full '> Satisfied</button>
            <button className='bg-blue-600 text-white font-medium px-4 py-3 rounded-full '> <i className="ri-arrow-right-line"></i></button>
            </div>
         </div>
    </div>
     </div>
  )
}

export default RightCard