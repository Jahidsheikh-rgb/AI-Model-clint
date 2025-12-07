import { Navigate } from "react-router";
import { AuthContext } from "../Provider/Provider";
import { useContext } from "react";


const PrivateRoute = ({childen}) => {
    
const { user } = useContext(AuthContext);
    // const location = useLocation();

     if (!user) return <Navigate to="/login" replace  />

    return childen;

};
export default PrivateRoute;