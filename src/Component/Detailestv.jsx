// Detailestv
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';

export default function Detailestv() {
    const[ moviapi, setMoviapi] = useState({})
    let {id}=useParams()
    async function movieapi(id){
        let {data}=await axios.get(`https://api.themoviedb.org/3/tv/${id}?api_key=bd7de1002d5d536889f2190d815dc7ec`)
        console.log(data);
        setMoviapi(data)
    }

    useEffect(()=>{
        // eslint-disable-next-line react-hooks/set-state-in-effect
        movieapi(id)
    },[])

  return <>
 <div className="container">
    <div className="row">
        <div className="col-md-4 my-4">
             <img src={'https://image.tmdb.org/t/p/w500/'+moviapi.poster_path} className='w-100 rounded rounded-5 bordering' alt="" />

        </div>
        <div className="col-md-8">
            <h3 className="">TiTle : <span className="color">{moviapi.name}</span></h3>
    <p className="py-2 h5">TagLine : <span className="color">{moviapi.tagline}</span></p>
    <ul className=" list-unstyled d-flex">{moviapi.genres?.map((x)=><div className="p-3 mx-2 rounded rounded-2 bg text-white" key={moviapi.id}>{x.name}</div>)}</ul>
    <p className="py-2 h5">Vote_Average : <span className="color">{moviapi.vote_average?.toFixed(1)}</span></p>
    <p className="py-2 h5">Vote_Count : <span className="color">{moviapi.vote_count?.toFixed(1)}</span></p>
    <p className="py-2 h5">Date : <span className="color">{moviapi.release_date}</span></p>
    <p className="py-2 h5">Overview : <span className="color">{moviapi.overview}</span></p>

        </div>
    </div>
 </div>
  
  </>
}