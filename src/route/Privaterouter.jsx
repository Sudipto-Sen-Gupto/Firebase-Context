
import { use } from 'react';
import { Authcontext } from '../component/context/Authcontext';
import { Navigate, useLocation } from 'react-router';

const Privaterouter = ({children}) => {

    const location =useLocation();
  console.log(location);
   const {user,loading} =use(Authcontext)
   if(loading){
    return <span className="loading loading-spinner text-warning"></span>
   }
   if(user){
    return children
   }
   return <Navigate to={'/login'}></Navigate>
   
};

export default Privaterouter;