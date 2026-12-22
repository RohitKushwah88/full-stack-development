 import {Bookmark} from 'lucide-react'

const App = () => {
  return (
<>
    <div className="parents">
         <div className="card">
          <div className="top">
            <img src="https://tse1.mm.bing.net/th/id/OIP.dLl9UyA6y1GTydI-npnoygHaHv?r=0&pid=Api&h=220&P=0" alt="" />
            <button> Save <Bookmark  size={12}/> </button>
          </div>
          <div className="center">
             <h3>Amazon  <span>5 days ago</span> </h3>
             <h2>Senior UI/UX Designer</h2>
             <div>
              <h4>Part Time</h4>
              <h4>Senior level</h4>
             </div>
          </div>

          <div className="bottom">
             <div>
              <div>
                <h3>$120/hr</h3>
                <p>Mumbai, India</p>
              </div>
              <button>Apply Now</button>
             </div>
          </div>

         </div>
    </div>
</>
  )
}

export default App