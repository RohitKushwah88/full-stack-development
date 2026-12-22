 import{useState} from"react";
import  Login  from "./component/Login";
const App = () => {
   const [text, setText] = useState("");

   function taketext(e){
    setText(e.target.value);
   }

  
  return (
<>
    {/* <div>
      app
    </div> 
    <input type="text" name="sometext" id="sometext" className="border" onChange={taketext} /> */}

       {/* <p>{text}</p>
        */}
       <Login/>
</>
  )

}
export default App