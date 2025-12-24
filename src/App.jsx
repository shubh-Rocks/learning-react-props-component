import Card from "./components/card";

const App = () => {
  const jobOpenings = [
    {
      brandLogo:
        "https://tse3.mm.bing.net/th/id/OIP.uBYsSL7JDekYP3VpxWZvYQHaHa?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3",
      companyName: "Google",
      datePosted: "5 days ago",
      post: "Frontend Developer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: 45, // dollars per hour
      location: "Mumbai, India",
    },
    {
      brandLogo:
        "https://i.pinimg.com/originals/01/ca/da/01cada77a0a7d326d85b7969fe26a728.jpg",
      companyName: "Amazon",
      datePosted: "2 weeks ago",
      post: "Backend Developer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: 50,
      location: "Bangalore, India",
    },
    {
      brandLogo:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Microsoft_logo.svg/480px-Microsoft_logo.svg.png",
      companyName: "Microsoft",
      datePosted: "10 days ago",
      post: "Software Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: 70,
      location: "Hyderabad, India",
    },
    {
      brandLogo:
        "https://tse2.mm.bing.net/th/id/OIP.N6q1UQrBEZ2PVWg-HcjjyQHaHa?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3",
      companyName: "Meta",
      datePosted: "1 week ago",
      post: "UI/UX Designer",
      tag1: "Part Time",
      tag2: "Junior Level",
      pay: 35,
      location: "Pune, India",
    },
    {
      brandLogo:
        "https://static.vecteezy.com/system/resources/previews/020/336/373/original/netflix-logo-netflix-icon-free-free-vector.jpg",
      companyName: "Netflix",
      datePosted: "3 weeks ago",
      post: "Product Manager",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: 80,
      location: "Delhi, India",
    },
    {
      brandLogo:
        "https://static.vecteezy.com/system/resources/previews/006/541/759/non_2x/spotify-logo-on-white-background-free-vector.jpg",
      companyName: "Spotify",
      datePosted: "4 days ago",
      post: "Mobile App Developer",
      tag1: "Contract",
      tag2: "Mid Level",
      pay: 55,
      location: "Chennai, India",
    },
    {
      brandLogo:
        "https://th.bing.com/th/id/OIP.WwDvKVy6R0Z4cX_YcM1T2AHaH-?w=172&h=186&c=7&r=0&o=5&cb=ucfimg2&dpr=2&pid=1.7&ucfimg=1",
      companyName: "Airbnb",
      datePosted: "6 weeks ago",
      post: "Data Analyst",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: 40,
      location: "Gurgaon, India",
    },
    {
      brandLogo:
        "https://th.bing.com/th?q=Uber+Logo+New+Driver&w=120&h=120&c=1&rs=1&qlt=70&o=7&cb=1&dpr=2&pid=InlineBlock&rm=3&ucfimg=1&mkt=en-IN&cc=IN&setlang=en&adlt=moderate&t=1&mw=247",
      companyName: "Uber",
      datePosted: "2 days ago",
      post: "DevOps Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: 75,
      location: "Bangalore, India",
    },
    {
      brandLogo:
        "data:image/jpeg;base64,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",
      companyName: "LinkedIn",
      datePosted: "10 weeks ago",
      post: "QA Engineer",
      tag1: "Part Time",
      tag2: "Junior Level",
      pay: 30,
      location: "Noida, India",
    },
    {
      brandLogo:
        "https://substackcdn.com/image/fetch/f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F8ed3d547-94ff-48e1-9f20-8c14a7030a02_2000x2000.jpeg",
      companyName: "Apple",
      datePosted: "1 month ago",
      post: "Machine Learning Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: 85,
      location: "Bangalore, India",
    },
  ];

  return (
    <div className="parent">
      {jobOpenings.map(function (elem) {
        return (
          <Card
            brandlogo={elem.brandlogo}
            company={elem.companyName}
            datePosted={elem.datePosted}
            tag1={elem.tag1}
            tag2={elem.tag2}
            pay={elem.pay}
            location={elem.location}
          />
        );
      })}
    </div>
  );
};

export default App;
