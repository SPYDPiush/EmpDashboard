import { useContext } from "react";
import Theme from '../context/Theme.context';

export default function useTheme(){
    return useContext(Theme);
}