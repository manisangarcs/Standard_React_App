import { createBrowserRouter, RouterProvider } from "react-router"
import RegisterForm from "../components/RegisterForm/RegisterForm"
import Calendar from "../components/Calendar/Calendar";
import ClientRegistration from "../components/ClientRegistration/ClientRegistration";
import ClientInfo from "../components/ClientInfo/ClientInfo";
import Check from "../components/Check/Check";

const router = createBrowserRouter([
    {
        path: "/registerform",
        element: <RegisterForm/>
    },
    {
        path: "/calendar",
        element: <Calendar/>
    },
    {
        path: "/clientregistration",
        element: <ClientRegistration/>
    },
    {
        path: '/clientinfo',
        element: <ClientInfo/>
    },
    {
        path: '/check',
        element: <Check/>
    }
])

export default router;

export function Parent(){
    const handleClick = (e)=> {
        console.log("button handler")
        return(
            <Child handleClick={handleClick}/>
        )
    }
}

export function Child({handleClick}){
    return(
        <button onClick={handleClick}>Submit</button>
    )
}
