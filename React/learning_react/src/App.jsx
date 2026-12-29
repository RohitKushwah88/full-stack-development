import { useState } from "react"

 useState
const App = () => {
         
    const [num, setNum] = useState([10,20,30])
    const btnClicked = ()=>
      {

        const newNum=[...num]
        newNum.push(99);

        setNum(newNum)

        // console.log(newNum);

        setNum(newNum)
        
    }




  return (
    <>
      
      <div>
        <h1>{num}</h1>
        <button onClick={btnClicked}> click</button>
      </div>
      
     
     </>
  )
}

export default App