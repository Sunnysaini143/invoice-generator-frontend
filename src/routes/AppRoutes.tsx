import { BrowserRouter, Route, Routes } from "react-router-dom";
import MainLayout from "../layout/MainLayout";
import Footer from "../components/Footer";
import Home from "../pages/Home";
import AuthLayout from "../layout/AuthLayout";
import Login from "../pages/Login";

const AppRoutes= ()=>{
return(
    <BrowserRouter>
    <Routes>
     <Route element={<MainLayout/>}>
       <Route path='/' element={<Home/>} />
     </Route>
     <Route element={<AuthLayout/>} >
     <Route path='/login' element={<Login/>} >
     </Route>

     </Route>
    </Routes>
    </BrowserRouter>
)
}
export default AppRoutes;