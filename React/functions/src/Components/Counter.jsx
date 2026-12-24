import React, { useState } from 'react'
  

//use of use State  with proper understandings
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

// we create three function and pass the diff value of setNUm useState and cretae button  and  onClick  code

export default Counter