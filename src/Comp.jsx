import { useState } from "react"


const Comp = () => {

  const[count, setCount] = useState(0);
  
  function increment(){
    setCount(count + 1);
  }

  function decrement(){
    setCount(count - 1);
  }

  function reset(){
    setCount(0);
  }

  return (
    <div>
        <h1>State: {count} </h1>
         <button onClick={increment}>Increment</button>
        <button onClick={decrement} disabled={count <= 0}>Decrement</button> 
        <button onClick={reset}>Reset</button>
    </div>
  )
}

export default Comp
