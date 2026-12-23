 import {Bookmark, LogIn} from 'lucide-react'
import Card from './components/Card'

const App = () => {
    
const JobDummyData = [
  {
    id: 1,
    brandLogo: "https://cdn.simpleicons.org/google",
    companyName: "Google",
    datePosted: "5 days ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$45/hr",
    location: "Mumbai, India"
  },
  {
    id: 2,
    brandLogo: "https://cdn.simpleicons.org/apple",
    companyName: "Apple",
    datePosted: "10 days ago",
    post: "UI/UX Designer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$60/hr",
    location: "Mumbai, India"
  },
  {
    id: 3,
    brandLogo: "https://cdn.simpleicons.org/meta",
    companyName: "Meta",
    datePosted: "2 weeks ago",
    post: "React Developer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$40/hr",
    location: "Mumbai, India"
  },
  {
    id: 4,
    brandLogo: "https://i.pinimg.com/originals/01/ca/da/01cada77a0a7d326d85b7969fe26a728.jpg",
    companyName: "Amazon",
    datePosted: "1 week ago",
    post: "Backend Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$55/hr",
    location: "Mumbai, India"
  },
  {
    id: 5,
    brandLogo: "https://logodownload.org/wp-content/uploads/2014/04/microsoft-logo-1.png",
    companyName: "Microsoft",
    datePosted: "3 days ago",
    post: "Software Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$50/hr",
    location: "Mumbai, India"
  },
  {
    id: 6,
    brandLogo: "https://cdn.simpleicons.org/netflix",
    companyName: "Netflix",
    datePosted: "4 weeks ago",
    post: "Data Analyst",
    tag1: "Part Time",
    tag2: "Senior Level",
    pay: "$65/hr",
    location: "Mumbai, India"
  },
  {
    id: 7,
    brandLogo: "https://cdn.simpleicons.org/nvidia",
    companyName: "NVIDIA",
    datePosted: "6 days ago",
    post: "AI/ML Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$70/hr",
    location: "Mumbai, India"
  },
  {
    id: 8,
    brandLogo: "https://tse4.mm.bing.net/th/id/OIP.kalYm3it1E0R32G5qV4h9gHaC9?r=0&pid=Api&h=220&P=0",
    companyName: "IBM",
    datePosted: "8 days ago",
    post: "Java Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$42/hr",
    location: "Mumbai, India"
  },
  {
    id: 9,
    brandLogo: "https://logos-world.net/wp-content/uploads/2020/09/Oracle-Logo-1995-Present.png",
    companyName: "Oracle",
    datePosted: "5 weeks ago",
    post: "Cloud Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$58/hr",
    location: "Mumbai, India"
  },
  {
    id: 10,
    brandLogo: "https://tse2.mm.bing.net/th/id/OIP.EsKC93oIoQrnOXL1zb8VHgHaEJ?r=0&pid=Api&h=220&P=0",
    companyName: "Adobe",
    datePosted: "10 weeks ago",
    post: "Web Developer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$38/hr",
    location: "Mumbai, India"
  }
];
 
console.log(JobDummyData);

 
  return (

<>
    <div className="parents">
                {JobDummyData.map(function(elem,idx){
                  return <div key={idx}>
                    <Card company ={elem.companyName} date={elem.datePosted} post={elem.post} tag1= {elem.tag1}  tag2={elem.tag2} pay={elem.pay} brandlogo={elem.brandLogo}/>
                
                  </div>
                })}
    </div>
</>
  )
}

export default App