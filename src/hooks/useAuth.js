import { useContext } from "react";
import Auth from "../context/Auth.context";

export default function useAuth(){
    return useContext(Auth)
} 