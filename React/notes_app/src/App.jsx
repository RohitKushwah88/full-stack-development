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
    
       console.log(task);
       
     

    setTitle("")
    setDetails("")
    
  }
  const deleteNote = (idx)=>{
      const copyTask = [...task];
      copyTask.splice(idx,1)
      setTask(copyTask)
      
    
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
         <div className="flex   flex-wrap   items-start justify-start mt-5  h-[90%] overflow-auto gap-5">
          {task.map(function ( elem, idx){
            return <div  key={idx} className="h-52 flex justify-between flex-col items-start relative text-black py-9 px-4 bg-cover   w-40 rounded-xl bg-[url('https://tse4.mm.bing.net/th/id/OIP.Qhj4IRMuVlrvgiBCQjvPEQHaH8?r=0&pid=Api&h=220&P=0')]"> 
         
           <div>
             <h3 className="leading-tight text-xl font-bold" > {elem.title}</h3>
             <p className="mt-2 leading-tight fonnt-medium text-gray-500  "> {elem.details}</p>
           </div>
           <button  onClick={()=>{
            deleteNote(idx)
           }} className=" w-full  bg-red-500 text-white py-3 text-xs rounded-2xl font-bold cursor-pointer">Delete Note</button>
              </div>
          })}
          

         </div>
        </div>
      </div>

      </>
  )
}

export default App