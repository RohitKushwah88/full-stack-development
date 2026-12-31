import { useState } from "react";

const App = () => {

   const [title, setTitle] = useState("")
  const [details, setDetails] = useState("")

  const [task, setTask] = useState([])

  const submithandler =(e)=>{
    e.preventDefault();
   
     const copyTask= [...task];
      
     copyTask.push({title,details})
     setTask(copyTask)
     console.log(copyTask);
     
     

    setTitle("")
    setDetails("")
    
  }

 
  return (
    <> 
     <div className="h-screen lg:flex bg-black text-white p-10">

        <form onSubmit={(e)=>{
          submithandler(e)
        }} className="flex lg:w-1/2 flex-col  items-start  gap-4  p-10"> 
         <h1 className="text-3xl font-bold ">Your Notes</h1>

             <input 
           className=" px-5  w-full py-2  font-medium border-2  outline-none rounded "
             
           type="text" 
           placeholder="Enter notes Headings"
           value={title}
           onChange={(e)=>{
            setTitle(e.target.value)
            
           }}
           />
          <textarea type="text"  
             placeholder="Write derails"
               className="px-5 py-2   font-medium outline-none w-full border-2 rounded h-32" 
             value={details}
             onChange={(e)=>{
              setDetails(e.target.value)
             }}
            />

          <button className="bg-white  text-black px-5   w-full py-2 rounded active:bg-gray-300"> Add Note</button>
          
           
        </form>
        
        <div className=" lg:w-1/2  lg:border-l-2 bg-gray-900 p-10">
        <h1 className="text-3xl font-bold ">Recent  Notes</h1>
         <div className="flex   flex-wrap  mt-5  h-full overflow-auto gap-5">
           <div className=" h-52 w-40 rounded-2xl bg-white">  </div>
           <div className=" h-52 w-40 rounded-2xl bg-white">      </div>
         </div>
        </div>
      </div>

      </>
  )
}

export default App