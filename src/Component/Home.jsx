


import React from 'react'
import Movie from './Movie'
import Tv from './Tv'
import Carton from './Carton'

export default function Home() {
  return <>
  <h1 className='text-center bg my-4 text-white'>Home All Film</h1>
  <Movie/>
  <Tv/>
  <Carton/>
  </>
}
