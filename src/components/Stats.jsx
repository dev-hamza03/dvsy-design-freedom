import React from 'react'

const Stats = () => {
  return (
    <div className='w-full h-auto px-28 py-12 pb-14 text-white flex justify-between'>
      
      <div className='flex flex-col items-center text-center'>
        <h4 className='text-lg text-[#d8caca] uppercase'>Designers</h4>
        <h2 className='text-5xl'>150+</h2>
      </div>

      <div className='flex flex-col items-center text-center'>
        <h4 className='text-lg text-[#d8caca] uppercase'>Clients</h4>
        <h2 className='text-5xl'>500+</h2>
      </div>

      <div className='flex flex-col items-center text-center'>
        <h4 className='text-lg text-[#d8caca] uppercase'>Masterpieces</h4>
        <h2 className='text-5xl'>20k+</h2>
      </div>

      <div className='flex flex-col items-center text-center'>
        <h4 className='text-lg text-[#d8caca] uppercase'>Events</h4>
        <h2 className='text-5xl'>50+</h2>
      </div>

    </div>
  )
}

export default Stats
