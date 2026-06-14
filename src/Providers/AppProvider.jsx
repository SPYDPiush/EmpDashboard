import { useState } from "react"
import Auth from "../context/Auth.context"
export default function AppProviders({children}){

    const [User,setUser] = useState({
      id: 1,
      name: "Aman",
      role: "Admin",
      email: "piush@gmail.com",
      isLoggedIn: false
    })



    const logout =() => {
        setUser({...User,isLoggedIn: false});
    }

    const login = () => {
        setUser({...User,isLoggedIn: true}); 
    }

    const [count,setCount] = useState(0);

    const plusCount = () => {
        setCount(prev => prev+1);
    }

    const minusCount = () => {
        setCount(prev => prev-1);
    }
    return(
        <Auth.Provider value={{User,logout,login,count,minusCount,plusCount}}>
            {children}
        </Auth.Provider>
    )
}