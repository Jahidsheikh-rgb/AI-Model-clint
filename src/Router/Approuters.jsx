import { createBrowserRouter } from "react-router-dom";
import Layout from "../Layouts/Layout";
import Errorpage from "../Errors/Errorpage";
import Home from "../Pages/Home";
import AddModel from "../Pages/AddModel";
import AllModel from "../Pages/AllModel";
import Login from "../Pages/Login";
import Register from "../Pages/Register";
import PrivateRoute from "./PrivateRoute";
import ModelPurchase from "../Pages/ModelPurchase";
import MyModels from "../Pages/MyModels";
import Forgetpass from "../Pages/Forgetpass";
import ViewDetails from "../Pages/ViewDetails";
import PurchaseModel from "../Pages/PurchaseModel";

const Approuters=  createBrowserRouter([
     {
    path: "/",
    element: <Layout />,
     errorElement: <Errorpage />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "add-model",
        element: <AddModel/>
        // <PrivateRoute>
        //   <AddModel/>

        // </PrivateRoute>
  
      },
      {
        path: "AllModel",
        element: <AllModel/>,
      },
      {
        path: "Login",
        element: <Login/>,
      },
      {
        path: "Register",
        element: <Register/>,
      },
      {
        path: "ModelPurchase",
        element: <ModelPurchase/>,
      },
       {
        path: "MyModels",
        element: <MyModels/>,
      },
      {
        path: "Forgetpass",
        element: <Forgetpass/>,
      },
      {
        path :"/AllModel/:id",
        element: <ViewDetails/>
      },
      {
        path :"PurchaseModel",
        element: <PurchaseModel/>,
      }
      
      


],
},


]);
export default Approuters;