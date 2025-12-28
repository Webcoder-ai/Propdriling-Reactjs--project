 
 
import { FaLinkedin, FaGithub, FaInstagram } from "react-icons/fa";
 
 function Card(props){
      return <>
        
        <div className="h-90 w-70 bg-white rounded py-1 px-1  overflow-hidden flex flex-col items-center justify-start relative">
             <div className="w-full h-35 bg-red-600 rounded">
                <img src={props.coverimg} alt="" className="rounded w-full h-full object-cover" />     
                </div> 
                <div className=" h-22 w-22 rounded-full bg-red-500 absolute top-23 overflow-hidden">
                  <img src={props.profile}  className="w-full h-full object-cover" />
                </div>
                  <h1 className="mt-9 text-2xl font-semibold ">{props.fullname}</h1>
                  <p className="text-center font-medium leading-none ">{props.title}</p>
                   <div className="flex gap-10 mt-4 font-semibold py-3 ">
                    <div className="flex flex-col items-center">
                      <h1 className="m-0 leading-none" >{props.likecount}</h1>
                      <p className="m-0 leading-none">Likes</p>
                    </div>
                     <div className="flex flex-col items-center ">
                      <h1 className="m-0 leading-none">{props.postcount}</h1>
                      <p className="m-0 leading-none">Post</p>
                    </div>
                     <div className="flex flex-col items-center">
                      <h1 className="m-0 leading-none">{props.viewcount}</h1>
                      <p className="m-0 leading-none">views</p>
                    </div>
                   </div>
                   <div className="w-full h-9  absolute bottom-0 flex items-center justify-center gap-7">
                        <h5><FaLinkedin className="text-blue-600 text-2xl cursor-pointer" /></h5>
                        <h5> <FaGithub className="text-black text-2xl cursor-pointer" /></h5>
                        <h5><FaInstagram className="text-pink-600 text-2xl cursor-pointer" /></h5>
                   </div>
                
        </div>



      </>
  }

  export default Card;