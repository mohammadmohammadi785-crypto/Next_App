import React from 'react'

function about() {
  return (
    <div className='w-full flex justify-center items-center gap-2.5 flex-col'>
      <div className='w-1/2 h-1/2 flex flex-col gap-2.5'>
        <input type="text" placeholder='Enter your name' />
        <input type="email" placeholder='Enter your email' />
        <input type="number" placeholder='Enter your age' />
        <input type="submit" value={'Save'} />
      </div>
    </div>
  )
}

export default about
