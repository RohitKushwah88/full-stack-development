import React, { useState } from 'react'

const Hooks = () => {

     const [num, setNum] = useState(20);
     const [user, setUser] = useState("rohit")
     const [arr, setArr] = useState([10,34,45,65])

        function  click(){
            //setNum will change the value of num it is called useState 
            
            setNum(45);
            setUser("RICR");
            setArr([23,45,54,45]);
        }
    
  return (
    <div>
            <h1> Value of num is {num} <br /> value of user is {user} <br /> valus of arr is{arr}</h1>
            <br />

            <button onClick={click}>Click</button>
            

    </div>
  )
}

export default Hooks