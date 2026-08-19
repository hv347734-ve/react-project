import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [time, settime] = useState(new Date())
  const [stopWatch,setStopWatch]=useState(0)
  const[mode,setMode]=useState("clock")
  const[running,setrunning]=useState(false)
  

  useEffect(() => {
    const interval = setInterval(() => {

      settime(new Date())
    }, 1000)
    return () => clearInterval(interval)
  }, [])

 useEffect(()=>{

  if(mode !=="stopWatch" || !running ) return

  const interval=setInterval(()=>{
    setStopWatch(prev => prev+1)
  },1000)

  return()=> clearInterval(interval)
 },[mode,running])
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
      <h1 className='flex justify-center  bg-red-500 text-black  font-bold p-3 rounded-2xl text-3xl w-90 '>Digital clock</h1>
      <div className='flex items-center justify-center w-90 h-90 bg-blue-400 rounded-3xl'>
        <div className='flex flex-col items-center  pl-2.5 w-80 h-80 bg-amber-50 rounded-xl'>
          <div className='flex flex-col items-center justify-center text-2xl font-bold  w-75 h-30 mt-6 bg-gray-500 rounded-xl text-white'>
            {mode === "clock" && (
              <>
                <h1>{time.toLocaleTimeString()}</h1>

                <h1>
                  {time.toLocaleDateString('en-IN', {
                    weekday: 'long',
                    day: '2-digit',
                    month: 'long',
                    year: 'numeric'
                  })}
                </h1>
              </>
            )}


            {mode ==="stopWatch" && (
              < div className="flex  gap-2 justify-center items-center">
                <h1>
                  {String(Math.floor(stopWatch / 3600)).padStart(2,"0")}:
                  {String(Math.floor((stopWatch % 3600) / 60)).padStart(2,"0")}:
                  {String(stopWatch % 60).padStart(2,"0")}
                </h1>
                <button onClick={() => setrunning(true)}>Start</button>
                <button onClick={()=>{setrunning(false)}}>Stop</button>
                <button onClick={()=>{setrunning(false); setStopWatch(0)}}>Reset</button>
              </div>
            )}
          </div>

          <button onClick={() => { setMode("clock") }} className='bg-blue-300 w-fit font-bold p-1 rounded-xl mt-3' >"Time / Date"</button>
          <button onClick={()=>{setMode("stopWatch")}} className='bg-blue-300 w-fit font-bold p-1 rounded-xl mt-3'>StopWatch </button>
        </div>
      </div>
    </div>
  )
}

export default App

