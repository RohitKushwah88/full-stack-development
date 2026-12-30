import { useState } from "react";

const App = () => {
  
   const [title, setTitle] = useState('')
  const submithandler= (e)=>{
    e.preventDefault()

    console.log("form submitted");
    
    
  }
  return (
    <>  
     <div>
        <form onSubmit={(e)=>{
          submithandler(e)
        }} > 
          <input type="text"  placeholder="Enter your Name...."
          value="" 
           onChange={(e)=>{
            console.log(e.target.value);
            
          }}/>
          
          <button> Submit</button>


        </form>
        <br />
     </div>
    </>
  )
}

export default App