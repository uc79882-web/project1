
import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import axios from "axios"

function Signup(){
     const [formData,setFormData]=useState({
            name:"", 
            email:"",
            password:""
        })
        const navigate=useNavigate()
        const handleChange=(e)=>{
    setFormData({...formData,[e.target.name]:e.target.value})
        }
        const handleSubmit=async(e)=>{
            e.preventDefault()
            try{
                const response=await axios.post("http://localhost:5000/api/auth/signup",formData)
                alert(response.data.message)
                navigate("/login")
            }
            catch(error){
                alert(error.response?.data?.message)
            }
        }
    return(
        <div className="min-h-screen flex itmes-center justify-center px-4">
            <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8">
                <h1 className="text-3xl font-bold text-center">
                    Create Account</h1>
                    <p className="text-center text-gray-500 mt-2">Signup to your account</p>
                <form onSubmit={handleSubmit}className="mt-8 space-y-5">

                   <input type="text" name="name" placeholder="enter name here" className="w-full border border-gray-300 rounded-lg px-4 py-3 outline:none focus:ring-2 focus-ring-blue-500" required onChange={handleChange} value={formData.name}/>

                    <input type="text" name="email" placeholder="enter email here" className="w-full border border-gray-300 rounded-lg px-4 py-3 outline:none focus:ring-2 focus-ring-blue-500" required onChange={handleChange} value={formData.email}/>

                     <input type="password" name="password" placeholder="enter password here" className="w-full border border-gray-300 rounded-lg px-4 py-3 outline:none focus:ring-2 focus-ring-blue-500" required onChange={handleChange} value={formData.password}/>

                     <button className="w-full bg-blue-500 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg">Login</button>
                </form>
                <p className="text-center mt-6 text-gray-600">Already have an account?
                    <Link to="/signup" className="text-blue-700 font-semibold mt-2">Login</Link>
                </p>
            </div>

        </div>
    )
}
export default Signup