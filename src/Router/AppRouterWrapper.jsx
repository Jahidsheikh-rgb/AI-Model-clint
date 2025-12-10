import { RouterProvider } from "react-router-dom";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "../Firebase/firebase.config";


import Approuters from "./Approuters";

export default function AppRouterWrapper() {
  const [currentUser] = useAuthState(auth);

  console.log("Logged User: ", currentUser);

  return <RouterProvider router={Approuters(currentUser)} />;
}
