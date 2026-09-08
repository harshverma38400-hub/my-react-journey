
import Card from './component/Card';

function App() {
  const jobOpenings = [
    {
      brandLogo: "https://cdn.simpleicons.org/google",
      companyName: "Google",
      datePosted: "2 days ago",
      post: "Frontend Engineer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$55/hour",
      location: "Bangalore, India",
    },
    {
      brandLogo: "https://cdn.simpleicons.org/meta",
      companyName: "Meta",
      datePosted: "5 days ago",
      post: "Software Engineer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$75/hour",
      location: "Hyderabad, India",
    },
    {
      brandLogo: "https://cdn.simpleicons.org/amazon",
      companyName: "Amazon",
      datePosted: "1 week ago",
      post: "SDE Intern",
      tag1: "Part Time",
      tag2: "Junior Level",
      pay: "$35/hour",
      location: "Chennai, India",
    },
    {
      brandLogo: "https://cdn.simpleicons.org/microsoft",
      companyName: "Microsoft",
      datePosted: "10 days ago",
      post: "Backend Developer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$90/hour",
      location: "Noida, India",
    },
    {
      brandLogo: "https://cdn.simpleicons.org/apple",
      companyName: "Apple",
      datePosted: "3 weeks ago",
      post: "iOS Developer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$80/hour",
      location: "Bangalore, India",
    },
    {
      brandLogo: "https://cdn.simpleicons.org/netflix",
      companyName: "Netflix",
      datePosted: "4 days ago",
      post: "Full Stack Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$95/hour",
      location: "Mumbai, India",
    },
    {
      brandLogo: "https://cdn.simpleicons.org/nvidia",
      companyName: "NVIDIA",
      datePosted: "2 weeks ago",
      post: "AI Engineer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$85/hour",
      location: "Pune, India",
    },
    {
      brandLogo: "https://cdn.simpleicons.org/adobe",
      companyName: "Adobe",
      datePosted: "6 days ago",
      post: "React Developer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$65/hour",
      location: "Noida, India",
    },
    {
      brandLogo: "https://cdn.simpleicons.org/uber",
      companyName: "Uber",
      datePosted: "12 days ago",
      post: "Data Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$85/hour",
      location: "Hyderabad, India",
    },
    {
      brandLogo: "https://cdn.simpleicons.org/salesforce",
      companyName: "Salesforce",
      datePosted: "8 days ago",
      post: "Cloud Engineer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$77/hour",
      location: "Gurugram, India",
    },
  ];

  

  return (
    
    <div  className='parent'> 
    {jobOpenings.map( (p)=>
    {

      return <Card company ={p.companyName} 
      img={p.brandLogo}
      post={p.post}
      pay ={p.pay}
      tag1={p.tag1}
      tag2={p.tag2}
      location={p.location}
      datePosted={p.datePosted}

              
      />
    }
    
    )}
     

   </div>

  )}

export default App
