import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (

    < >
    <div className='flex justify-center items-center  h-screen bg-gray-700'>
    <div className=' w-100 h-100  bg-gray-800 rounded-md '>
      <h1 className='flex justify-center text-4xl font-bold text-cyan-700 p-2.5'>Counter App</h1>
      <div className='flex justify-center mt-4.5 text-2xl font-bold text-red-400'>Count:{count}</div>
      <div className='flex justify-center mt-14 text-2xl gap-8 font-bold text-white'>
        <button onClick={()=>setCount(prev=>prev+1)} className='bg-blue-600 rounded-md border-none hover:bg-blue-700 p-1'>Additon(+):{count}</button>
        <button onClick={()=>setCount(prev => Math.max(0, prev - 1))
        // {
        //   if(count<=0){
        //     setCount(0)
        //   }
        //   else{
        //     setCount(prev=>prev-1)
        //   }
        // }
        } className='bg-blue-600 rounded-md border-none hover:bg-blue-700 p-1'>Subtraction(-):{count}</button> 
        
      </div>
      <div className='flex justify-center items-center'>
       <button onClick={()=>setCount(0)} className='  text-2xl  bg-red-600 rounded-2xl border-none hover:bg-red-700 mt-10 p-1'>Reset</button>
       </div>
    </div>
    </div>
    </>
  )
}

export default App
