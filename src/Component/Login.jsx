

import { useFormik } from 'formik'
import * as Yup from 'yup'
import axios from "axios"
import { useNavigate } from 'react-router-dom'
import Auth from '../assets/Side Image.png'
import toast from 'react-hot-toast'
export default function Login({ saveLoginData }) {
  let navigate = useNavigate()

  async function logindata(values){
    let {data} = await axios.post(` https://note-sigma-black.vercel.app/api/v1/users/signin`,values)
    console.log(data);
      localStorage.setItem("token",data.token)
      if (typeof saveLoginData === 'function') saveLoginData()
    toast.success("Login successfully",{position:"top-center"})
    navigate("/home")
  }

let vaildationschema=Yup.object({
        email:Yup.string().email('invalid email address').required('email is required'),
      password:Yup.string().matches(/^[A-Z][a-z-0-9]{5,8}$/,"password not matched").required('password is required')
})

  let formik=useFormik({
    initialValues:{
      email:"",
      password:""
    },
    validationSchema:vaildationschema,
    onSubmit:(values)=>logindata(values)
    
  })
  return <>
  <div className="container mt-5 mb-5">
    <div className="row">
      <div className="col-md-6">
        <img src={Auth} alt="" className='w-100' />
      </div>
      
  <div className="col-md-6 ">
    <h1 className='text-center  '>Login</h1>
    <form onSubmit={formik.handleSubmit}>
      {/* email */}
      <div className="form-group color">
        <label htmlFor="email" className='h3 mt-3 mb-3  '>Email</label>
        <input type="email" name="email" id="email"  className='form-control mb-3 bordering'
         value={formik.values.email}
          onChange={formik.handleChange}
          />
          {formik.errors.email&&formik.touched.email?<div className=" alert alert-danger">{formik.errors.email}</div>:" "}
  </div>

  <div className="form-group color">
        <label htmlFor="password" className='h3 mt-3 mb-3 '>Password</label>
<input type="password" name="password" id="password"  className='form-control mb-3 bordering'
          value={formik.values.password}
        onChange={formik.handleChange}/>
        {formik.errors.password&&formik.touched.password?<div className=" alert alert-danger">{formik.errors.password}</div>:" "}

  </div>
  <div className="d-flex justify-content-center">
  <button type="submit" className='btn btn-outline-info mt-3 mb-3 '>Login</button>
  </div>
    </form>
  </div>
    </div>
  </div>
  </>
}
