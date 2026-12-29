
const App = () => {
  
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
          <input type="text"  placeholder="Enter your Name...."/>
          
          <button> Submit</button>


        </form>
        <br />
     </div>
    </>
  )
}

export default App