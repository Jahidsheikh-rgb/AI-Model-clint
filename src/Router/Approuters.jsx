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
import EditModel from "../Pages/EditModel";
import { Navigate } from "react-router-dom";


const Approuters = (currentUser) =>
  createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      errorElement: <Errorpage />,
      children: [
        { path: "/",
           element: <Home /> },
        { path: "add-model", 
          element: currentUser? <AddModel /> : <Navigate to="/Login" /> },
        { path: "AllModel", 
          element: <AllModel /> },
        { path: "Login",
           element: <Login /> },
        { path: "Register",
           element: <Register /> },

           
        { path: "/ModelPurchase/:email?", element: <ModelPurchase /> },

        {
          path: "/MyModels",
          element: <MyModels 
          user={currentUser} />, 
          
        },

        { path: "Forgetpass", 
          element: <Forgetpass /> },
        { path: "/AllModel/:id",
           element: <ViewDetails
            user={currentUser} /> },
        { path: "PurchaseModel", 
          element: <PurchaseModel /> },

          
          { path: "/edit/:id", 
          element: <EditModel/> },
      ],
    },
  ]);

export default Approuters;
