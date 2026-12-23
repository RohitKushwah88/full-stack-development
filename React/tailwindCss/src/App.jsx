import Navbar from "./components/section1/Navbar"
import Section1 from "./components/section1/Section1"
import Section2 from "./components/section2/Section2"
import section2 from "./components/section2/Section2"

const App = () => {
  return (
<>
    <div className=" h-screen w-full bg-gray-900"> 
      <Section1 />
      <Section2/>
      <Navbar/>
    </div>
</>
  )
}

export default App