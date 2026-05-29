async function about() {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  return (
    <div className='w-full flex h-screen justify-center items-center gap-2.5 flex-col'>
      <div className='w-1/2 h-1/2 flex flex-col gap-2.5 border rounded-md p-5'>
        <h1 className='text-center text-2xl font-bold'>Regestration form</h1>
        <input className='border rounded-md p-2 h-12' type="text" placeholder='Enter your name' />
        <input className='border rounded-md p-2 h-12' type="email" placeholder='Enter your email' />
        <input className='border rounded-md p-2 h-12' type="number" placeholder='Enter your age' />
        <input className='border rounded-md p-2 h-12 hover:cursor-pointer' type="submit" value={'Save'} />
      </div>
    </div>
  )
}

export default about
