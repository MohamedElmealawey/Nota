import { createContext, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

export const AuthContext = createContext();

const AuthContextProvider = ({ children }) => {
  const URI = import.meta.env.VITE_BACKEND_URI;
  const navigate = useNavigate();
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [user,setUser]=useState(localStorage.getItem("user") || null);
  const [isDark,setIsDark]=useState(localStorage.getItem("isDark") || false);
  const [isLoading,setIsLoading]=useState(false);
  
  const login = async ({ email, password,rememberMe }) => {
    setIsLoading(true);
    try {
        const { data } = await axios.post(`${URI}/user/login`, { email, password,rememberMe });
            if (data.success) {
                toast.success(data.message);
                localStorage.setItem("token", data.token);
                localStorage.setItem("user", JSON.stringify(data.data));
                setUser(data.data);
                setToken(data.token);
                navigate("/");
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error(error.response?.data?.message || error.message);
        }finally{
            setIsLoading(false);
        }
    };

    const register = async ({ fullName,email, password,focus }) => {
        setIsLoading(true);
        try {
            const { data } = await axios.post(`${URI}/user/register`, { fullName,email, password,focus });
            if (data.success) {
                toast.success(data.message);
                navigate("/login");
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error(error.response?.data?.message || error.message);
        }finally{
            setIsLoading(false);
        }
    };

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
    localStorage.removeItem("token");
    setToken("");
    navigate("/login");
  };
  
  const forgetPassword=async({email})=>{
    setIsLoading(true);
    try{
        const {data}=await axios.post(`${URI}/user/forget-password`,{email});

        if(data.success){
            toast.success(data.message);
            navigate()
        }
        toast.error(data.message)
    }catch(error){
        console.log(error.message);
    }finally{
        setIsLoading(false);
    }
  }

  const toggleDarkMode=()=>{
    setIsDark(!isDark);
    localStorage.setItem("isDark",!isDark);
  }
  return (
    <AuthContext.Provider value={{ login, register, logout,forgetPassword, token ,user,isLoading,toggleDarkMode,isDark}}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContextProvider;