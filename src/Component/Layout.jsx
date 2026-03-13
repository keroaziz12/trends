import React from 'react'
import Navbar from './Navbar'
import Footer from './Footer'
import {Outlet} from "react-router-dom"

// eslint-disable-next-line no-unused-vars
export default function Layout({logindata,setLoginData}) {
  return <>
  <Navbar logindata={logindata}setLoginData={setLoginData}/>
<Outlet/>
  <Footer/>
  
  </>
}
