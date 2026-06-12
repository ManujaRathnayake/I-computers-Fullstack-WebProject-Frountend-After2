import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios"; 

// 💡 වෙනස් කළ ස්ථානය: toast කියන එකත් මෙතනට එකතු කළා
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    function handleLogin() {
        console.log("Email:", email);
        console.log("Password:", password);

        axios.post(`${import.meta.env.VITE_API_URL}/users/login`, {
            email: email,
            password: password
        })
        .then((response) => {
            console.log("Backend Response Data:", response.data);

            if (response.data && response.data.token) {
                localStorage.setItem("token", response.data.token);
                
               
                toast.success("Login Successful! Welcome back.", {
                    position: "top-center",
                    autoClose: 2000
                });

                
                setTimeout(() => {
                    if (response.data.isAdmin === true) { 
                        navigate("/admin");
                    } else {
                        navigate("/");
                    }
                }, 1500);

            } else {
                toast.error(response.data?.message || "Login failed.");
            }
        })
        .catch((error) => {
            console.error("Axios Error Object:", error);
            const errorMsg = error.response?.data?.message || "Invalid password or email";
            toast.error(errorMsg, {
                position: "top-center"
            });
        });
    }

    return (
        <div className='w-full h-screen bg-[url("/myimage.jpg")] bg-center bg-cover bg-no-repeat flex items-center justify-center '>
            
            
            <ToastContainer position="top-center" autoClose={3000} nonce="" />

            <div className="w-1/2 h-full"></div>
            
            <div className="w-1/2 h-full flex items-center justify-center border-2">
                <div className="w-[400px] h-[500px] backdrop-blur-lg rounded-xl shadow-2xl flex flex-col items-center justify-center">
                    
                    <h1 className="text-4xl font-bold text-gray-800 mb-8">Sign in</h1>
                    
                    {/* Email Input */}
                    <input 
                        onChange={(e) => setEmail(e.target.value)}
                        value={email}
                        type="email" 
                        placeholder="Email" 
                        className="w-[300px] h-[40px] mb-4 px-3 rounded-md border border-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-500"
                    />
                    
                    {/* Password Input */}
                    <input
                        onChange={(e) => setPassword(e.target.value)}
                        value={password}
                        type="password" 
                        placeholder="Password" 
                        className="w-[300px] h-[40px] mb-2 px-3 rounded-md border border-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-600"
                    />
                    
                    <p className="w-[300px] text-right text-sm text-gray-500 mb-6">
                        Forget password? <a href="#" className="text-blue-500 hover:underline">Click here</a>
                    </p>
                    
                    {/* Login Button */}
                    <button 
                        onClick={handleLogin}
                        className="w-[300px] h-[40px] bg-gray-500 text-white rounded-md hover:bg-gray-600 transition duration-300"
                    >
                        Login
                    </button>
                    
                    {/* Sign up Link */}
                    <p className="text-gray-500 mt-6">
                        Don't have an account? <Link to="/signup" className="text-blue-500 hover:underline">Sign up</Link>
                    </p>

                </div>
            </div>
        </div>
    );
}