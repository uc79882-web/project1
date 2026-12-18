
import { Link,useNavigate } from "react-router-dom"
function Navbar(){
    const navigate=useNavigate()
    const token=localStorage.getItem("token")
    const Logout=()=>{
        localStorage.removeItem("token")
        localStorage.removeItem("user")
        navigate("/login")
    }

    return(
        <div className="bg-slate-900 text-white">
            <div className="max-w-7xl mx-auto p-5 flex justify-between items-center">
                <h1 className="font-bold">MERN AUTH</h1>
                <div className="flex gap-3">
                    {
                        !token?
                        (<>
                    
                <Link className="px-4 py-2 hover:bg-slate-700 rounded-lg" to="/login">Login</Link>
                <Link className="px-4 py-2 hover:bg-slate-700 rounded-lg" to="/signup">Signup</Link>
                </>):
                (<>
                    <Link className="px-4 py-2 hover:bg-slate-700 rounded-lg" to="/dashboard">Dashboard</Link>
                    <Link className="px-4 py-2 hover:bg-slate-700 rounded-lg" onClick={Logout}>
                        Logout
                    </Link>
                </>)
             }
                </div>
            </div>
        </div>
    )
}

export default Navbar