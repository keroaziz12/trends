import React, { useState } from 'react'
import {createBrowserRouter, RouterProvider} from "react-router-dom"
import Layout from './Component/Layout'
import Home from './Component/Home'
import Movie from './Component/Movie'
import Tv from './Component/Tv'
import Register from './Component/Register'
import Login from './Component/Login'
import Detailestv from './Component/Detailestv'
import Detailesmovie from './Component/Detailesmovie'
import Detailescarton from './Component/Detailscarton'
import Carton from './Component/Carton'
import{Toaster}from "react-hot-toast"
import { jwtDecode } from 'jwt-decode'
import { useEffect } from 'react'

export default function App() {
  let[logindata,setLoginData]=useState(null)
  function saveLoginData(){
    let Encodedtoken=localStorage.getItem("token")
    let Decodedtoken=jwtDecode(Encodedtoken)
    console.log(Decodedtoken);
    setLoginData(Decodedtoken)

  }

  useEffect(()=>{
    if(localStorage.getItem("token")!=null){
      // eslint-disable-next-line react-hooks/set-state-in-effect
      saveLoginData()
    }
  },[])
let x= createBrowserRouter([
  {path:"" , element:<Layout logindata={logindata} setLoginData={setLoginData}/>,children:[
    {path:"home",element:<Home/>},
    {path:"movie",element:<Movie/>},
    {path:"tv",element:<Tv/>},
    {path:"Carton",element:<Carton/>},
    {path:"Detailesmovie/:id",element:<Detailesmovie/>},
    {path:"Detailescarton/:id",element:<Detailescarton/>},
    {path:"Detailestv/:id",element:<Detailestv/>},
    {path:"register",element:<Register/>},
    {index:true,element:<Login saveLoginData={saveLoginData}/>},
    {path:"login",element:<Login saveLoginData={saveLoginData}/>}
  ]}
])
  return <>
  <Toaster/>
  <RouterProvider router={x}></RouterProvider>
  </>
}
