import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';


export default function Carton() {
  const [carton1, setCarton1] = useState([]);
  const [showAll, setShowAll] = useState(false);

  async function cartonApi() {
    try {
      const { data } = await axios.get('https://api.themoviedb.org/3/discover/movie?with_genres=16&api_key=44ee5523e457e74020effc2bddc4592e');
      console.log(data.results);
      setCarton1(data.results);       
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    cartonApi();
  }, []);

  return (
    <div className="container">
      <h1 className='text-center bg my-4 text-white'>Animation Movies</h1>
      <div className="row">
        {carton1.slice(0, showAll ? carton1.length : 5).map(x => {
          return (
            <div className="col-md-3" key={x.id}>
              <Link to={`/Detailescarton/${x.id}`}>
                <div className="position-relative mb-2">
                  <img src={'https://image.tmdb.org/t/p/w500/'+x.poster_path} className='w-100 rounded rounded-5 bordering' alt={x.title} height={350} />
                  <div className="inlayer rounded rounded-5">
                    <div className="info2">
                      <h3>{x.title}</h3>                      
                    </div>
                  </div>
                  {x.vote_average?<div className="bg p-2 text-white position-absolute top-0 end-0 ">{x.vote_average.toFixed(1)}</div>:""}
                </div>
              </Link>
            </div>
          );
        })}
      </div>
      {!showAll && carton1.length > 5 && <div className="text-center my-3"><button className="btn btn-outline-primary" onClick={() => setShowAll(true)}>Show More</button></div>}
    </div>
  );
}