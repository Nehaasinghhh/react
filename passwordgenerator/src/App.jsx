import { useState,useCallback, useRef, useEffect} from 'react'
import './App.css'

function App() {
  const [lenght, setLength] = useState(8)
  const[numberAllowed, setNumberAllowed] =useState(false)
  const[charAllowed, setCharAllowed] =useState(false)
  const [password,setPassword] =useState("")


     const passwordRef =useRef(null)


    const passwordGenerator = useCallback(() => {
      let pass =""
      let str=" lkjhgirugvjnresliugytoiaeorigvjngmvf"
 
if (numberAllowed) str +="9087867453"
if (charAllowed ) str +="!@#^%^%*^&%$%&78"

for (let i=1;i<= lenght;i++){
  let char =Math.floor(Math.random()*str.length)
 
   pass+=str.charAt(char)

}

setPassword(pass)
    },[lenght,numberAllowed,charAllowed ])


    const copyPasswordToClipboard = useCallback(() => {
      passwordRef.current.select()
      window.navigator.clipboard.writeText(password)
    },[password])

useEffect(() => {
  passwordGenerator()
},[lenght,numberAllowed,charAllowed,passwordGenerator ])

  return (
    <>
     <div className='w-full max-w-md mx-auto shadow-md rounded-lg
     px-4 my-8 text-pink-500 bg-gray-800'> 
      <h1 className='text-white text-center my-3'>Password Generator</h1>
     <div className='className="flex shadow rounded-lg overflow-hidden mb-4"'>
      <input 
      type="text"
      value={password}
      className='outline-none w-full py-1 px-3 '
      placeholder='password'
      readOnly
      ref={passwordRef}
       />
        <button
        onClick={copyPasswordToClipboard}
        
        className='outline-none bg-amber-500 text-shadow-white 
         px-2 py-2 shrink-0
        '>copy 
        </button>
      </div>

        <div className='flex text-sm gap-x-4'>
          <div className='flex items-center gap-x-1'>
            <input
            type="range"
            min={1}
            max={100}
            value={lenght}
            onChange={(e) => setLength(e.target.value)}
           />
           <label> Lenght: {lenght}</label>
            </div>
            <div className='flex items-center gap-x-1'>
            <input
            type="checkbox"
            checked={numberAllowed}
            onChange=
            {(e) => setNumberAllowed(e.target.checked)}
            />

            <label htmlFor='numberInput'>Number</label>
            
             </div>
       <div className='flex items-center gap-x-1'>
            <input
            type="checkbox"
            checked={charAllowed}
            id="characterAllowed" 
            onChange=
            {(e) => setCharAllowed(e.target.checked)}
            />
            <label htmlFor='characterInput'>Character</label>
            
     </div>



      </div>
      </div>
      </>
 
)


}
export default App
