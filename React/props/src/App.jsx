import Card from "./components/Card"

const App = () => {
  return (
<>
    <div className="parent">
     
      <Card  user="Rohit" age={19}/>
      <Card  user="Raja" age={20}/>
      <Card  user="sujal" age={100}/>

    

    </div>
</>
  )
}

export default App