import React, { useEffect, useState } from 'react';
import { Authcontext } from './Authcontext';
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { auth } from '../../authentication.init';


const Authprovider = ({children}) => {

  

   const [user,setUser]=useState(null)
   const [loading,setLoading]=useState(true)
     const detail=(email,pass)=>{
       setLoading(true)
      return  createUserWithEmailAndPassword(auth,email,pass)
     
      }

      const signIn=(email,pass)=>{
         setLoading(true)
        return signInWithEmailAndPassword(auth,email,pass)
      }

     const signout=()=>{
   setLoading(true)
     return signOut(auth)
}
    

       useEffect(()=>{
          const unsubcribe=onAuthStateChanged(auth,(currentUser)=>{
            console.log("Currentuser",currentUser);
            setUser(currentUser)
            setLoading(false)
          })
          return unsubcribe;
       },[])
     


      const detailObj={
        detail,
        signIn,
        user,signout,loading
      }
    return (
     

        <div>
            <Authcontext value={detailObj}>
                {
                    children
                }
            </Authcontext>
        </div>
    );
};

export default Authprovider;