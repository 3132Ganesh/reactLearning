
import Cards from './Components/Cards';

const App = () => {
  const jobopenings=[
  
  {
    "brandLogo": "https://images.jdmagicbox.com/comp/vijayawada/c9/0866px866.x866.220106162939.t4c9/catalogue/izip-autos-currency-nagar-vijayawada-battery-operated-auto-rickshaw-manufacturers-b0qywe2mgm-250.jpg",
    "companyName": "IZIP Autos India Pvt Ltd",
    "location": "Hyderabad, Telangana",
    "datePosted": "3 days ago",
    "postTags": ["fulltime", "junior level", "onsite"],
    "payPerHourUSD": 6,
    "jobTitle": "Junior Software Developer"
  },
  {
    "brandLogo": "https://dynamic.placementindia.com/recruiter_comp_logo/573467.jpg",
    "companyName": "Threshold Software Solutions Pvt Ltd",
    "location": "Gachibowli, Hyderabad",
    "datePosted": "2 days ago",
    "postTags": ["fulltime", "junior level", "onsite"],
    "payPerHourUSD": 7,
    "jobTitle": "Backend Developer"
  },
  {
    "brandLogo": "https://media.licdn.com/dms/image/v2/C4D0BAQGWosZPqFwd0g/company-logo_200_200/company-logo_200_200/0/1631331430251?e=2147483647&v=beta&t=Q8sRrgWZGThrM-oEHeMSpHcfmRlHPAGymVbVfZ6WTrI",
    "companyName": "Castus Info",
    "location": "Remote (Work from Home)",
    "datePosted": "5 days ago",
    "postTags": ["internship", "junior level", "work from home"],
    "payPerHourUSD": 5,
    "jobTitle": "Data Science Intern"
  },
  {
    "brandLogo": "https://d2u1z1lopyfwlx.cloudfront.net/thumbnails/2f91ef88-743f-53b0-bd90-660b318953b3/e1552eaa-b7d1-56e6-a296-59dbf0e1db7d.jpg",
    "companyName": "Shriyan Software Services",
    "location": "Hitec City, Hyderabad",
    "datePosted": "1 day ago",
    "postTags": ["fulltime", "entry level", "onsite"],
    "payPerHourUSD": 6.5,
    "jobTitle": "Full Stack Developer"
  },
  {
    "brandLogo": "https://d2u1z1lopyfwlx.cloudfront.net/thumbnails/5d519d11-4c6a-5d8e-956d-b8257d445de5/e1552eaa-b7d1-56e6-a296-59dbf0e1db7d.jpg",
    "companyName": "Recode Minds",
    "location": "Madhapur, Hyderabad",
    "datePosted": "4 days ago",
    "postTags": ["fulltime", "junior level", "onsite"],
    "payPerHourUSD": 8,
    "jobTitle": "AI/ML Engineer"
  },
  {
    "brandLogo": "https://d2u1z1lopyfwlx.cloudfront.net/thumbnails/d3c78ce8-747e-5a2e-bd4c-7f91e46abbcf/e1552eaa-b7d1-56e6-a296-59dbf0e1db7d.jpg",
    "companyName": "Virtue Software Technologies Pvt Ltd",
    "location": "Kukatpally, Hyderabad",
    "datePosted": "6 days ago",
    "postTags": ["fulltime", "senior level", "onsite"],
    "payPerHourUSD": 15,
    "jobTitle": "Senior Cloud Engineer"
  },
  {
    "brandLogo": "https://d2u1z1lopyfwlx.cloudfront.net/thumbnails/d1e0f188-454f-5955-a66a-f9453f24b535/e1552eaa-b7d1-56e6-a296-59dbf0e1db7d.jpg",
    "companyName": "Galactix Solutions Pvt Ltd",
    "location": "Uppal, Hyderabad",
    "datePosted": "2 days ago",
    "postTags": ["fulltime", "junior level", "onsite"],
    "payPerHourUSD": 7,
    "jobTitle": "Python Developer"
  },
  {
    "brandLogo": "https://d2u1z1lopyfwlx.cloudfront.net/thumbnails/eaaebfed-d06d-5467-9da4-877ad9cca8b9/e1552eaa-b7d1-56e6-a296-59dbf0e1db7d.jpg",
    "companyName": "Super Claims",
    "location": "Remote (Work from Home)",
    "datePosted": "1 day ago",
    "postTags": ["fulltime", "mid level", "work from home"],
    "payPerHourUSD": 12,
    "jobTitle": "DevOps Engineer"
  },
  {
    "brandLogo": "https://d2u1z1lopyfwlx.cloudfront.net/thumbnails/e5bd881c-1358-5330-8ee0-b9c5444333eb/e1552eaa-b7d1-56e6-a296-59dbf0e1db7d.jpg",
    "companyName": "DataTeach.ai",
    "location": "Banjara Hills, Hyderabad",
    "datePosted": "3 days ago",
    "postTags": ["fulltime", "junior level", "onsite"],
    "payPerHourUSD": 9,
    "jobTitle": "Data Analyst"
  },
  {
    "brandLogo": "https://st.perplexity.ai/estatic/0b226c450798410ac541646c86ec31afd840e5beab817a5d84fa821e7db61981ec84c3b4a3f072a7a2e1899c9fb06c6e9789f6f0d3099b1073ec6300d0974f06e8e89b6e22604129179f13e90e38f61fedad982273a555a99fdd79996be6c74a",
    "companyName": "PepsiCo",
    "location": "Financial District, Hyderabad",
    "datePosted": "5 days ago",
    "postTags": ["fulltime", "senior level", "onsite"],
    "payPerHourUSD": 18,
    "jobTitle": "Senior Software Architect"
  }

];
console.log(jobopenings);

  return (
    <div className="parent">
      {jobopenings.map(function(elem){
        return <Cards logo={elem.brandLogo} company={elem.companyName} post={elem.datePosted} job={elem.jobTitle} loc={elem.location} sal={elem.payPerHourUSD} tags={elem.postTags} />;
      })}
    </div>
  );
};

export default App;