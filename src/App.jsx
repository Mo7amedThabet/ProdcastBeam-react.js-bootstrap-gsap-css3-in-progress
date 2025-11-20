import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './Components/Home/Home'
import Layout from './Components/Layout/Layout'
import Login from './Components/Auth/Login/Login'
import Register from './Components/Auth/Register/Register'
import style from './App.module.css'

export default function App() {

  let routers = createBrowserRouter([
    {
      path: '',
      element: <Layout />,
      children: [
        { index: true, element: <Home /> },
        {path:"login",element:<Login/>},
        {path:"register",element:<Register/>}
      ]
    }
  ]);

  return (
    <>
      <RouterProvider router={routers} />


    </>
  );
}
