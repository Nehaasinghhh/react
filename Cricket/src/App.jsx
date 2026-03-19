import { useState } from 'react'
import './App.css'


export default function Game() {
   const [score, setScore] = useState(0);
   const [isOut, setIsOut] = useState(false);
   const [reset,setReset] = useState(false)

const handleScore = (runs) => { if (!isOut) 
  { setScore(prev => prev  + runs);
   }
   };

const handleOut = () =>
   { setIsOut(true); };

const handleReset = () => 
  { setScore(0); 
    setIsOut(false); };

return ( <div  className="w-full h-screen flex flex-wrap justify-center items-center bg-cover bg-no-repeat"
            style={{
  backgroundImage: `url('https://images.pexels.com/photos/36230651/pexels-photo-36230651.jpeg')`,
}} >
   <div className="bg-black/70 text-white p-8 rounded-2xl shadow-xl text-center"> 
   <h1 className="text-3xl font-bold mb-4">Score Board</h1>

<p className="text-xl mb-2">Score: {score}</p>

    {isOut && (
      <p className="text-red-500 font-semibold mb-2">Player is OUT!</p>
    )}

    <div className="flex gap-4 mt-4 justify-center">
      <button
        onClick={() => handleScore (1)}
        className="bg-green-500 px-4 py-2 rounded-lg hover:bg-green-600"
      >
        1 Score
      </button>

      <button onClick={() =>handleScore(2)}
      className='bg-green-500 px-4 py-2 rounded-lg hover:bg-green-600'>
      2 Score
      </button>
 
          <button onClick={() =>handleScore(4)}
      className='bg-green-500 px-4 py-2 rounded-lg hover:bg-green-600'>
      4 score
      </button>

      <button onClick={() => handleScore(6)}
      className='bg-green-500 px-4 py-2 rounded-lg hover:bg-green-600'>
       6 score
      </button>

      <button
        onClick={handleOut}
        className="bg-red-500 px-4 py-2 rounded-lg hover:bg-red-600">
        Out
      </button>

      <button
        onClick={handleReset}
        className="bg-blue-500 px-4 py-2 rounded-lg hover:bg-blue-600"
      >
        Reset
      </button>
    </div>
  </div>
</div>

); }