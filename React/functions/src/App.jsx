import React from 'react'

const App = () => {
 
   function inputChanging(){
    console.log("typing.....");
    
   }



  return (
   <div>

     <div> <h2>heloo, Rohit </h2>
        
        {/* <button onDoubleClick={btnClicked}>change user</button> */}
        
        </div>

  <br />
  <br />


        <div>
          <input onChange={inputChanging} type="text" name="something" placeholder=' Enter a Name...'  />
        </div>
   </div>

        

    
  )
}

export default App