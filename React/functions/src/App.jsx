import React from 'react'

const App = () => {
 
  //  function inputChanging(){
  //   console.log("typing.....");
    
  //  }


  return (
   <div>

     <div> <h2>heloo, Rohit i am good what your age type me bro beo bor bro can can you youy you yoou you  </h2>
        
        {/* <button onDoubleClick={btnClicked}>change user</button> */}
        
        </div>

  <br />
  <br />

      <div className='box'  onMouseMove={(e)=>{
        console.log(e);
        
      }}>

      </div>


        {/* <div>
          <input onChange={inputChanging} type="text" name="something" placeholder=' Enter a Name...'  />
        </div> */}
   </div>

        

    
  )
}

export default App