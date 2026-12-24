import React from 'react'
import Hooks from './Components/Hooks';
import Counter from './Components/Counter';

const App = () => {
 
  //  function inputChanging(){
  //   console.log("typing.....");
    
  //  }
 
     const pagescroll= ()=>{
      console.log("pagescrolling");
      
     }

  return (
  //  <div>

  //    <div> <h2>heloo, Rohit i am good what your age type me bro beo bor bro can can you youy you yoou you  </h2>
        
  //       {/* <button onDoubleClick={btnClicked}>change user</button> */}
        
  //       </div>

  // <br />
  // <br />

  //     <div className='box'  onMouseMove={(e)=>{
  //       console.log(e);
        
  //     }}>

  //     </div>


  //       {/* <div>
  //         <input onChange={inputChanging} type="text" name="something" placeholder=' Enter a Name...'  />
  //       </div> */}
  //  </div>
 



        // <div onWheel={pagescroll}>
        //   <div className='page1'>
              
        //   </div>
        //   <div className='page2'>
              
        //   </div>
        //   <div className='page3'>
              
        //   </div>
        // </div>

    <div>
      {/* <Hooks/> */}
      <hr />
      <hr /><hr />

      <Counter/>
    </div>
  )
}

export default App