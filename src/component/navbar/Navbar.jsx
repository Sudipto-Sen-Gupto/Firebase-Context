import React, { use } from 'react';
import { NavLink } from 'react-router';
import './nav.css'
import { Authcontext } from '../context/Authcontext';
const Navbar = () => {
  const {user,signout}=use(Authcontext)

  const handleClick=()=>{
    signout().then(res=>console.log(res)).catch(err=>console.log(err))
  }
    const list =<nav>
        <NavLink to={'/'}>Home</NavLink>
    <NavLink to={'about'}>About</NavLink>
    <NavLink to={'signup'}>Sign Up</NavLink>
    <NavLink to={'login'}>LogIn</NavLink>
    <NavLink to={'dashboard'}>Dashboard</NavLink>
    {
      user&& <><NavLink to={'order'}>Order</NavLink>
      <NavLink to={'products'}>Products</NavLink></>
    }
    </nav>
    return (
        <div>
            <div class="navbar bg-base-100 shadow-sm">
  <div class="navbar-start">
    <div class="dropdown">
      <div tabindex="0" role="button" class="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabindex="-1"
        class="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        {
            list
        }
      </ul>
    </div>
    <a class="btn btn-ghost text-xl">daisyUI</a>
  </div>
  <div class="navbar-center hidden lg:flex">
    <ul class="menu menu-horizontal px-1">
      
          {
            list
          }
    </ul>
  </div>
  <div class="navbar-end">
   {
    user?  <a class="btn" onClick={handleClick}>Sign Out</a>: <a class="btn">Sign In</a>
   }
  </div>
</div>
        </div>
    );
};

export default Navbar;