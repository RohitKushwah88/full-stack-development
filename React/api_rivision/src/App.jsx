const App = () => {

//    async function getData(){
//     const response = await fetch("https://jsonplaceholder.typicode.com/posts/1");
     
//     console.log(response);
    
// }

  const getData = async ()=>{
  const  response = await fetch ("https://jsonplaceholder.typicode.com/users");
  const datab= await response.json();
  console.log(datab);
  
  
}
  return (
    <>
     <div>
      <button onClick={getData} className="bg-blue-600 border rounded p-5  m-7"> on click </button>
     </div>

    </>
  )
}

export default App