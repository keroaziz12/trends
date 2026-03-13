import React, { useEffect, useState } from 'react';
import axios from "axios";
import { Link } from 'react-router-dom';

export default function Tv() {

const [movie1 ,setMovie1]=useState([])
const [showAll, setShowAll] = useState(false)

 async function MovieApi(){
        let {data}=await axios.get(`https://api.themoviedb.org/3/trending/tv/day?api_key=44ee5523e457e74020effc2bddc4592e`)
    console.log(data.results);
    setMovie1(data.results)
    
    }

    useEffect(()=>{
        // eslint-disable-next-line react-hooks/set-state-in-effect
        MovieApi()
    },[])
  return<>
<div className="container">
  <h1 className='text-center bg my-4 text-white'> Trend Movie </h1>
     <div className="row">
           {movie1.slice(0, showAll ? movie1.length : 5).map((x)=><div className="col-md-3" key={x.id}>
            <Link to={`/Detailestv/${x.id}`}>

          <div className="position-relative mb-2 ">
           <img src={'https://image.tmdb.org/t/p/w500/'+x.poster_path} className='w-100 rounded rounded-5 bordering' alt="" />
           <div className="inlayer rounded rounded-5">
            <div className="info2">
              <h3>{x.name}</h3>
            </div>
           </div>
       {x.vote_average?<div className="bg p-2 text-white position-absolute top-0 end-0 ">{x.vote_average.toFixed(1)}</div>:""}
           </div> 
           </Link>
      </div>
 )}
     </div>
     {!showAll && movie1.length > 5 && <div className="text-center my-3"><button className="btn btn-outline-primary" onClick={() => setShowAll(true)}>Show More</button></div>}
   </div>
  
   </>
}