import Card from "./component/Card"

const users = [
  {
    fullname: "Nora Fatehi",
    title: "Model & Dancer",
    likeCount: "72.9k",
    postCount: "836",
    viewCount: "342.9k",
    profile: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400",
    coverImg: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800"
  },
  {
    fullname: "Aman Verma",
    title: "Frontend Developer",
    likeCount: "12.4k",
    postCount: "120",
    viewCount: "98.2k",
    profile: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=400",
    coverImg: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800"
  },
  {
    fullname: "Rohit Singh",
    title: "UI/UX Designer",
    likeCount: "18.6k",
    postCount: "245",
    viewCount: "210k",
    profile: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400",
    coverImg: "https://images.unsplash.com/photo-1492724441997-5dc865305da7?w=800"
  },
  {
    fullname: "Priya Sharma",
    title: "Content Creator",
    likeCount: "55.1k",
    postCount: "640",
    viewCount: "480k",
    profile: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400",
    coverImg: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800"
  },
  {
    fullname: "Arjun Mehta",
    title: "Full Stack Developer",
    likeCount: "9.2k",
    postCount: "98",
    viewCount: "65k",
    profile: "https://images.unsplash.com/photo-1552058544-f2b08422138a?w=400",
    coverImg: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800"
  },
  {
    fullname: "Sneha Kapoor",
    title: "Digital Marketer",
    likeCount: "31k",
    postCount: "410",
    viewCount: "290k",
    profile: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400",
    coverImg: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800"
  },
  {
    fullname: "Rahul Yadav",
    title: "Software Engineer",
    likeCount: "14.8k",
    postCount: "178",
    viewCount: "132k",
    profile: "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?w=400",
    coverImg: "https://images.unsplash.com/photo-1487014679447-9f8336841d58?w=800"
  },
  {
    fullname: "Anjali Gupta",
    title: "Product Designer",
    likeCount: "22.3k",
    postCount: "305",
    viewCount: "198k",
    profile: "https://images.unsplash.com/photo-1548142813-c348350df52b?w=400",
    coverImg: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800"
  }
];




   function App(){
       return <div className=" w-full bg-cyan-800 py-2 px-2 flex gap-5 flex-wrap overflow-x-hidden justify-center">
          {users.map((elem)=>{

             return <Card
               fullname={elem.fullname}
                profile={elem.profile}
                title={elem.title}
                coverimg={elem.coverImg}
                likecount={elem.likeCount}
                postcount={elem.postCount}
                viewcount={elem.viewCount}
             
             />
            
          })} 

       </div>
        
   }

   export default App;