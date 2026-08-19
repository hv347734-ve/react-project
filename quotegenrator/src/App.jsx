import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [selectedText, setSelectedText] = useState("")
  
  const copySelectedText=()=>{
    

    if(selectedText){
      navigator.clipboard.writeText(selectedText);
    }
  };
  const quotes=[
    {
      quote:"Be the change that you wish to see in the world.",
      author:" — Mahatma Gandhi"
    },
    {
      quote:"It is nothing to die; it is dreadful not to live.",
      author:" — Victor Hugo"
    },
    {
      quote:"There is no greater agony than bearing an untold story inside you." ,
      author:"— Maya Angelou"
    },
    {
      quote:"You only live once, but if you do it right, once is enough.",
      author: "— Mae West"
    }
    
  ]
  const[quote,setquote]=useState("" )

  const genrateQuote=()=>{
    const randomIndex=Math.floor(Math.random()*quotes.length) 
    setquote(quotes[randomIndex])
  }

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <div className='flex flex-col  items-center  w-xl h-80 bg-amber-200 rounded-xl'>
        <h1 className='font-bold text-2xl p-6'>Random Quote Generator</h1>
        
        <div className='flex flex-col  items-center pb-6'>
          <h1 className='font-medium p-2'>{quote.quote} 
            <button
              onMouseUp={() =>
                setSelectedText(window.getSelection().toString())
              }
              onClick={copySelectedText}
              className="bg-blue-500 text-white p-2 rounded-lg hover:bg-blue-700 cursor-pointer ml-2"
            >
              Copy
            </button>
          </h1>
          <h1 className='font-medium p-2'>{quote.author}</h1>
        </div>
      <button  onClick={genrateQuote} className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-700 cursor-pointer">
        New Quote 🚀
      </button>
      </div>
    </div>
  )
}

export default App
