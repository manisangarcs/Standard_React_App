import { useContext } from "react";
import { FormContext } from "./formContext";

export function ProfileDisplay(){
    const contextValue = useContext(FormContext)
    console.log("print context value from children : ",contextValue)
}