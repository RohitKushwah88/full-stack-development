import React, { useState } from 'react'

const Counter = () => {
    const [Num, setNum] = useState(0)

    function increaseNum()
    {
      console.log("increses");
      setNum(Num+1)
      
    }
    function decreaseNum()
    {
       console.log("decreses");
       setNum(Num-1)
       
    }
    function JumNum()
    {
       console.log("decreses");
       setNum(Num+5)
       
    }
  return (
    <div>
        <h1>{Num}</h1>
        <button onClick={increaseNum}>increase</button>
        <button onClick={decreaseNum}>decrease</button>
        <button onClick={JumNum}> jumb by 5</button>
        
    </div>
  )
}

export default Counter