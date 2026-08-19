import { useState,useCallback,useEffect,useRef } from "react"

function App() {
  const[length,setLength]=useState(8)
  const[numberAllowed,setNummberAllowed]=useState(false);
  const[charAllowed,setCharAllowed]=useState(false)
  const[password,setPassword]=useState("")


  //useref hook-:copy password ye page reload nahi karta
const passwordref=useRef(null)


//usecallback:-function ko memorise karne ke liye hota hai takki har render par naya function na bane
  const passwordGenrator=useCallback(()=>{
    let pass=""
    let str="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if(numberAllowed) str+="0123456789"
    if(charAllowed) str+="!@#$%^&*-_+=[]{}~`"

    for(let i=1;i<=length;i++){
      let char=Math.floor(Math.random()*str.length+1)

      pass+=str.charAt(char)
    }

    setPassword(pass)
  },[length,numberAllowed,charAllowed,setPassword])


  const copyPasswordtoclick= useCallback(()=>{
    passwordref.current?.select();

    passwordref.current.setSelectionRange(0,3);
    window.navigator.clipboard.writeText(password)
  },[password])


//useeffect:-while length,numberAlloweded,passworgenrtor will change(rander) then it works
  useEffect(()=>{
    passwordGenrator()
    },[length,numberAllowed,charAllowed,passwordGenrator])

  return (
    <>
    <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-4 my-8 text-orange-500 bg-gray-800 '>
      <h1 className="text-white text-center my-3">Password Genrator</h1>
      <div className="flex shadow rounded-lg overflow-hidden mb-4 ">
        <input type="text"
        value={password}
        className="outline-none w-full py-1 px-3 bg-white  "
        placeholder="password"
        readOnly
        ref={passwordref}
        />
        <button onClick={copyPasswordtoclick}
         className="outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0">copy</button>
        </div>
        <div className="flex text-sm gap-x-2">
          <div className="flex items-center gap-x-1">
            <input type="range"
            min={6}
            max={100}
            value={length}
            className="cursor-pointer"
            onChange={(e)=>{setLength(e.target.value)}}
             />
             <label >Length:{length}</label>
          </div>

       <div className="flex items-center gap-x-1">
          <input
           type="checkbox"
            defaultChecked={numberAllowed}
            id="numberInput"
            onChange={()=>{setNummberAllowed((prev)=> !prev);
            }}
             />
             <label htmlFor="numberInput">Numbers</label>
          </div>
      <div className="flex items-center gap-x-1">
          <input
           type="checkbox"
            defaultChecked={charAllowed}
            id="charInput"
            onChange={()=>{setCharAllowed((prev)=> !prev);
            }}
             />
             <label htmlFor="charInput">Characters</label>
       </div>

        </div>
        </div>
    </> 
  )
}

export default App;
