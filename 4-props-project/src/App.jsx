import {Bookmark} from 'lucide-react'
import Card from './components/Card'


const App = () => {

  
  const jobs = [
  {
    companyLogo: "https://tse1.mm.bing.net/th/id/OIP.88Q8RMyq2SW7_J-j5-9B2QHaHa?pid=Api",
    companyName: "Google",
    postDate: "5 days ago",
    position: "Backend Developer",
    tag1: "Full-time",
    tag2: "Senior Level",
    price: "$120/hr",
    location: "Bangalore, India"
  },
  {
    companyLogo: "https://tse1.mm.bing.net/th/id/OIP.ay6-PtJvo3QtPhDrLJzXIAHaHa?cb=ucfimg2&pid=ImgDet&ucfimg=1&w=181&h=181&c=7&dpr=1.5&o=7&rm=3",
    companyName: "Amazon",
    postDate: "3 days ago",
    position: "Frontend Developer",
    tag1: "Full-time",
    tag2: "Mid Level",
    price: "$95/hr",
    location: "Hyderabad, India"
  },
  {
    companyLogo: "https://tse4.mm.bing.net/th/id/OIP.KzOFPzLnbMPTb4zlzxi8PgHaHa?pid=Api&P=0&h=220",
    companyName: "Apple",
    postDate: "1 week ago",
    position: "iOS Developer",
    tag1: "Full-time",
    tag2: "Senior Level",
    price: "$130/hr",
    location: "Bangalore, India"
  },
  {
    companyLogo: "https://tse1.mm.bing.net/th/id/OIP.N1GrvXlrCBYRjuPKChowigHaEK?pid=Api&P=0&h=220",
    companyName: "Meta",
    postDate: "2 weeks ago",
    position: "Full Stack Developer",
    tag1: "Remote",
    tag2: "Senior Level",
    price: "$140/hr",
    location: "Remote, India"
  },
  {
    companyLogo: "https://tse1.mm.bing.net/th/id/OIP.Of2MrfKXGN1chuR1adiytQHaHa?pid=Api&P=0&h=220",
    companyName: "Netflix",
    postDate: "6 days ago",
    position: "Backend Engineer",
    tag1: "Full-time",
    tag2: "Senior Level",
    price: "$150/hr",
    location: "Mumbai, India"
  },
  {
    companyLogo: "https://tse2.mm.bing.net/th/id/OIP.PWoq1WvDQDxc_MPv4Jt0GwHaHa?pid=Api&P=0&h=220",
    companyName: "Microsoft",
    postDate: "4 days ago",
    position: "Cloud Engineer",
    tag1: "Full-time",
    tag2: "Mid Level",
    price: "$110/hr",
    location: "Pune, India"
  },
  {
    companyLogo: "https://tse3.mm.bing.net/th/id/OIP.NF9pXP4AlXPqSgrCBRhnsQHaHa?pid=Api&P=0&h=220",
    companyName: "Uber",
    postDate: "3 weeks ago",
    position: "Frontend Engineer",
    tag1: "Contract",
    tag2: "Senior Level",
    price: "$105/hr",
    location: "Hyderabad, India"
  },
  {
    companyLogo: "https://tse2.mm.bing.net/th/id/OIP.WwDvKVy6R0Z4cX_YcM1T2AHaH-?pid=Api&P=0&h=220",
    companyName: "Airbnb",
    postDate: "2 days ago",
    position: "React Developer",
    tag1: "Remote",
    tag2: "Mid Level",
    price: "$115/hr",
    location: "Remote, India"
  },
   {
    companyLogo: "https://tse1.mm.bing.net/th/id/OIP.EfoVW27xFJIBT_tsQw60AAHaCu?pid=Api&P=0&h=220",
    companyName: "Infosys",
    postDate: "1 week ago",
    position: "Java Developer",
    tag1: "Full-time",
    tag2: "Junior Level",
    price: "$45/hr",
    location: "Mysore, India"
  },
  {
    companyLogo: "https://tse3.mm.bing.net/th/id/OIP.5x0bqIWJZ0Q912i6olkDLwHaEK?pid=Api&P=0&h=220",
    companyName: "Oracle",
    postDate: "5 days ago",
    position: "Database Engineer",
    tag1: "Full-time",
    tag2: "Senior Level",
    price: "$100/hr",
    location: "Bangalore, India"
  }
];


  return (
    <div className='parent'>
      {jobs.map(function(elem,idx){
        
          
        return <div key={idx}>
         <Card companyName={elem.companyName} logo={elem.companyLogo} postDate={elem.postDate} position={elem.position} tag1={elem.tag1} tag2={elem.tag2} price={elem.price} location={elem.location} />
        </div>
      })}
    </div>
  )
}

export default App

