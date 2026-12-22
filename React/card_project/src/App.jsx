 import { Bookmark } from 'lucide-react'

const App = () => {
  return (
<>
    <div className="parents">
         <div className="card">
          <div className="top">
            <img src="https://completewebgraphics.com/wp-content/uploads/2025/12/web-application-development-img.jpg" alt=" img not found" />
            {/* <button> Save <Bookmark  size={12}/> </button> */}
          </div>
          <div className="center">
             <h2> I Am Rohit kushwah  </h2>
             <h3>Senior UI/UX Designer</h3>
             <div>
              <h4>Part Time</h4>
              <h4>Junior developer</h4>
             </div>
          </div>

          <div className="bottom">
             <div>
              
              <button>Apply Now</button>
             </div>
          </div>

         </div>
    </div>
</>
  )
}

export default App