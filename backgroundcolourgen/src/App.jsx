

import { useState } from 'react'
import './App.css'

function App() {
  const [color,setcolor]=useState("black")

  const randomColor = () => {
  const letters = "0123456789ABCDEF";
  let newcolor = "#";

  for (let i = 0; i < 6; i++) {
    newcolor += letters[Math.floor(Math.random() * 16)];
  }

  setcolor(newcolor);
};
  return (
    <div className="flex flex-col  justify-end pb-16 pl-16 h-screen  "style={{backgroundColor:color}}>
      <div className='flex gap-8 font-bold px-3 py-2 bg-white rounded-2xl w-fit'>
        <button onClick={()=>setcolor("blue")} 
         className='bg-blue-600 p-1.5  rounded-lg hover:bg-blue-700 ' style={{backgroundColor:"blue"}}>Blue</button>
        <button onClick={()=>setcolor("red")} 
         className='bg-red-600 p-1.5 rounded-lg hover:bg-red-700' style={{backgroundColor:"red"}}>Red</button>
        <button onClick={()=>setcolor("orange")} 
         className='bg-orange-600  p-1.5 rounded-lg hover:bg-orange-700' style={{backgroundColor:"orange"}}>Orange</button>
        <button onClick={()=>setcolor("pink")}  
        className='bg-pink-600 p-1.5 rounded-lg hover:bg-pink-700' style={{backgroundColor:"pink"}}>Pink</button>
        <button onClick={()=>setcolor("green")} 
         className='bg-green-600 p-1.5 rounded-lg hover:bg-green-700' style={{backgroundColor:"green"}}>Green</button>
       
        <button onClick={randomColor} 
         className=' p-1.5 rounded-lg bg-amber-200' >Random colour</button>
      </div>
    </div>
  )
}

export default App
