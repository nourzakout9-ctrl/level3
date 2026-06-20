import Home from "./pages/Home";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Basic from './pages/Basic';
import Framework from "./pages/Framework";
import Tips from "./pages/Tips";
import Singin from "./pages/SignIn";
import Singup from "./pages/SignUp";
import {useContext } from "react";
import Data from "./context/Data";

const router = createBrowserRouter([
    {
    path: "/Signin",
    element: <Singin />,
  },
    {
    path: "/Signup",
    element: <Singup />,
  },
  {
    path: "/",
    element: <Home />,
    errorElement: <h1>Not Found</h1>,
  },
  {
    path: "/Basic",
    element: <Basic />,
  },
  {
    path: "/Framework",
    element: <Framework />,
  },
  {
    path: "/Tips",
    element: <Tips/>,
  },
]);
function App() {
    const {theme} = useContext(Data);

  return (
<div className={`${theme}`}>
    <RouterProvider router={router} />
</div>
  
  );
}

export default App;