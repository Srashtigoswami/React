import React from 'react'
import Card from './components/Card'
import User from './components/User'



const App = () => {
 
      const jobOpenings = [
  {
    brandlogo: "https://logo.clearbit.com/google.com",
    name: "Google",
    dateposted: "5 days ago",
    post: "Software Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$32/hour",
    location: "Mumbai, India"
  },
  {
    brandlogo: "https://logo.clearbit.com/microsoft.com",
    name: "Microsoft",
    dateposted: "1 week ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$30/hour",
    location: "Mumbai, India"
  },
  {
    brandlogo: "https://logo.clearbit.com/amazon.com",
    name: "Amazon",
    dateposted: "10 days ago",
    post: "Software Development Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$38/hour",
    location: "Mumbai, India"
  },
  {
    brandlogo: "https://logo.clearbit.com/apple.com",
    name: "Apple",
    dateposted: "2 weeks ago",
    post: "iOS Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$35/hour",
    location: "Mumbai, India"
  },
  {
    brandlogo: "https://logo.clearbit.com/meta.com",
    name: "Meta",
    dateposted: "3 weeks ago",
    post: "React Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$40/hour",
    location: "Mumbai, India"
  },
  {
    brandlogo: "https://logo.clearbit.com/netflix.com",
    name: "Netflix",
    dateposted: "4 weeks ago",
    post: "UI/UX Designer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$28/hour",
    location: "Mumbai, India"
  },
  {
    brandlogo: "https://logo.clearbit.com/nvidia.com",
    name: "NVIDIA",
    dateposted: "6 weeks ago",
    post: "AI/ML Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$45/hour",
    location: "Mumbai, India"
  },
  {
    brandlogo: "https://logo.clearbit.com/oracle.com",
    name: "Oracle",
    dateposted: "8 weeks ago",
    post: "Cloud Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$36/hour",
    location: "Mumbai, India"
  },
  {
    brandlogo: "https://logo.clearbit.com/adobe.com",
    name: "Adobe",
    dateposted: "10 weeks ago",
    post: "Product Designer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$27/hour",
    location: "Mumbai, India"
  },
  {
    brandlogo: "https://logo.clearbit.com/salesforce.com",
    name: "Salesforce",
    dateposted: "12 weeks ago",
    post: "Backend Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$34/hour",
    location: "Mumbai, India"
  }
];
      // {
      // user:'srashti',
      // age:20
      // },
      // {
      // user:'piyush',
      // age:31
      // },
      // {
      // user:'abhay',
      // age:32
      // }
     

// arr.map(function(elem){
//   console.log(elem.user);

console.log(jobOpenings);

  return(
    <div className='parent'>
      {jobOpenings.map(function(elem,idx){
        return <div key={idx}>
          <Card company={elem.name} post={elem.post} brandlogo={elem.brandlogo}   dateposted={elem. dateposted}  tag1={elem.tag1} tag2={elem.tag2} pay={elem.pay}  location={elem.location} dateposted={elem.dateposted}/>
          {/* <h1>hlo</h1>
        <h2>{elem.pay}</h2> */}
        </div>
      })}
    </div>
  
  )

}
export default App

