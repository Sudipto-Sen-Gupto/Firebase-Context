import React from 'react';
import { createBrowserRouter } from 'react-router';
import root from '../root/root';
import Home from '../../pages/home/Home';
import About from '../../pages/about/About';
import Login from '../../pages/Login/Login';
import Signup from '../../pages/Signup/Signup';
import Order from '../../pages/order/Order';
import Product from '../../pages/product/Product';
import Privaterouter from '../../route/Privaterouter';
import Dashboard from '../../pages/dashboard/Dashboard';
export const router=createBrowserRouter([{
    path:'/',
    Component:root,
    children:[
        {
            index:true,
            Component:Home
        },
        {
            path:'about',
            Component:About
        },
        {
            path:'login',
            Component:Login
        },
        {
            path:'signup',
            Component:Signup
        },
        {
            path:'order',
           element:<Privaterouter>
            <Order></Order>
           </Privaterouter>
        },
        {
            path:'products',
            element: <Privaterouter>
                <Product></Product>
            </Privaterouter>
        },
        {
            path:'dashboard',
            element:<Privaterouter><Dashboard></Dashboard></Privaterouter>
        }
    ]
}])