import axios from "axios"
import Auth from "../assets/Side Image.png"

import { useFormik } from "formik"

import * as Yup from "yup"
import { useNavigate } from "react-router-dom"
import toast from "react-hot-toast"
export default function Register() {
  let navigate = useNavigate()
  async function registerdata(values){
    let{data}=await axios.post('https://note-sigma-black.vercel.app/api/v1/users/signUp',values)
    console.log(data);
    toast.success("Register successfully",{position:"top-center"})
    navigate("/")
  
  }



  let vaildationSchema =Yup.object({ 
    name: Yup.string().required("Name is required").max(15, "Name should be less than 15 characters"),
    email: Yup.string().required("Email is required").email("Email is not valid"),
    password: Yup.string().required("Password is required").matches(/^[A-Z][a-z0-9]{5,10}$/, "Password should start with capital letter and be 6-9 characters long"),
    age: Yup.number().required("Age is required").positive("Age must be a positive number"),
    phone: Yup.string().required("Phone is required").matches(/^01[0125][0-9]{8}$/, "Phone number must be 10 digits"),
  })
  let formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      password: "",
      age: "",
      phone: "",
    },
    onSubmit: (values) => registerdata(values), 
    validationSchema:vaildationSchema
  })

  return <>
  <div className="container mt-5 mb-5 ">
    <div className="row">
      <div className="col-md-6">
        <img src={Auth} alt="" className='w-100' />
      </div>
      <div className="col-md-6 ">
        <h2 className="mb-4 pinktitle text-center">Create Your Account</h2>
        <form onSubmit={formik.handleSubmit}>
          <div className="form-group color">
             <label htmlFor="Name" className='mb-2 h5 notfound'>Name</label>
      <input className='form-control trend bordering' id='Name'
       type="text" name='name' placeholder='Name'
        value={formik.values.name}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        />
        {formik.errors.name && formik.touched.name ? <div className="alert alert-danger">{formik.errors.name}</div> : ""}
          </div>
          <div className="form-group color">
             <label htmlFor="Email" className='mb-2 h5 notfound'>Email</label>
      <input className='form-control trend bordering' id='Email'
        type="email" name='email' placeholder='Email'
        value={formik.values.email}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        />  
        {formik.errors.email && formik.touched.email ? <div className="alert alert-danger">{formik.errors.email}</div> : ""}
          </div>
          <div className="form-group color">
             <label htmlFor="Password" className='mb-2 h5 notfound'>Password</label>    
      <input className='form-control trend bordering' id='Password'   
        type="password" name='password' placeholder='Password'
        value={formik.values.password}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        />
        {formik.errors.password && formik.touched.password ? <div className="alert alert-danger">{formik.errors.password}</div> : ""}
          </div>
          <div className="form-group color">
             <label htmlFor="Age" className='mb-2 h5 notfound'>Age</label>
      <input className='form-control trend bordering' id='Age'
        type="number" name='age' placeholder='Age'
        value={formik.values.age}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        />
        {formik.errors.age && formik.touched.age ? <div className="alert alert-danger">{formik.errors.age}</div> : ""}
          </div>
          <div className="form-group color">
             <label htmlFor="Phone" className='mb-2 h5 notfound'>Phone</label>
      <input className='form-control trend bordering' id='Phone'
        type="text" name='phone' placeholder='Phone'
        value={formik.values.phone}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        />
        {formik.errors.phone && formik.touched.phone ? <div className="alert alert-danger">{formik.errors.phone}</div> : ""}
          </div>
  <button type='submit' className=' d-flex text-center p-2 px-4 btn btn-outline-info mt-3 mb-3 pinktitle'>Register</button>
        </form>
      </div>
    </div>
  </div>
  </>
}


