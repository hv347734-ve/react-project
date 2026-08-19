import { useCallback, useState,useEffect,useRef } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {


  const passwordref=useRef(null)



  const[password,setPassword]=useState("")
  const[length,setlength]=useState(8)
  const[numberAllowed,setNumber]=useState(false)
  const[charAllowed,setchar]=useState(false)

  
  const passwordGenrator=useCallback(()=>{
    let pass=""
    let str="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if(numberAllowed) str+="0123456789"
    if(charAllowed) str+="!@#$%^&*-_+=[]{}~`"

    for(let i=1;i<=length;i++){
      let char=Math.floor(Math.random()*str.length)

      pass+=str.charAt(char)
    }

    setPassword(pass)
  },[length,numberAllowed,charAllowed,setPassword])

  

  const copyPasswordtoclick= useCallback(()=>{
    passwordref.current?.select();

    passwordref.current.setSelectionRange();
    window.navigator.clipboard.writeText(password)
  },[password])



  // useEffect(()=>{
  //   passwordGenrator()
  //   },[length,numberAllowed,charAllowed,passwordGenrator])



  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <div className='flex flex-col  items-center  w-xl h-80 bg-amber-200 rounded-xl'>
       <h1 className='font-bold text-2xl p-6'>Random Quote Generator</h1>
       
        <div >
          <label className='font-bold text-xl'
          htmlFor="password">Password :</label>
          <input 
          className='border-2 border-black border-r-0 rounded-l-md w-60 px-3 py-1 h-9.5' 
          value={password}
          type="text" placeholder='password'
          id='password'
          readOnly
          ref={passwordref} 
          />
          <button onClick={copyPasswordtoclick}
          className="border border-l-0  bg-blue-500 text-white px-3 py-1 rounded-r-md hover:bg-blue-700 h-10">
           Copy
          </button>
        </div>
       <div className='flex gap-4 pt-6'>
        <p>
        <label htmlFor="length">Length{length}</label>
        <input type="range" id='length' 
         min={6}
        max={100}
        value={length}
        onChange={(e)=>{setlength(e.target.value)}}
        />
        </p>
        <p>
        <input type="checkbox" id='number' 
        onChange={()=>{setNumber(prev=>!prev);}}
        />
        <label htmlFor="number">Number</label>
        </p>
        <p>
        <input type="checkbox" id='char' 
        onChange={()=>{setchar(prev=>!prev);}}
        />
        <label htmlFor="char">Special Characters</label>
        </p>
       </div>
      <button  onClick={passwordGenrator} 
      className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-700 mt-7">
        Genrate Password 🚀
      </button>
      </div>
    </div>
  )
}

export default App