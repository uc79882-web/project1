
import { useState } from "react"
import { Link,useNavigate } from "react-router-dom"
import axios from "axios"

function Login(){
    const [formData,setFormData]=useState({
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
            const response=await axios.post("http://localhost:5000/api/auth/login",formData)
            localStorage.setItem("token",response.data.token)
            localStorage.setItem("user",JSON.stringify(response.data.user))
            alert("Login successful")
            navigate("/dashboard")
        }
        catch(error){
            alert(error.response?.data?.message || "Login failed")
        }
    }

    return(
        <div className="min-h-screen flex items-center justify-center px-4">
            <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8">
                <h1 className="text-3xl font-bold text-center">
                    Welcome to home</h1>
                <p className="text-center text-gray-500 mt-2">Login to your account</p>
                <form onSubmit={handleSubmit}className="mt-8 space-y-5">
                    <input type="text" name="email" placeholder="example@gmail.com" className="w-full border border-gray-300 rounded-lg px-4 py-3 outline:none focus:ring-2 focus:ring-blue-500" required onChange={handleChange} value={formData.email}/>

                     <input type="password" name="password" placeholder="enter password here" className="w-full border border-gray-300 rounded-lg px-4 py-3 outline:none focus:ring-2 focus-ring-blue-500" required onChange={handleChange} value={formData.password}/>

                     <button className="w-full bg-blue-500 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg">Login</button>
                </form>
                <p className="text-center mt-6 text-gray-600">Don't have an account?
                    <Link to="/dashboard" className="text-blue-700 font-semibold mt-2">Signup</Link>
                </p>
            </div>

        </div>
    )
}
export default Login