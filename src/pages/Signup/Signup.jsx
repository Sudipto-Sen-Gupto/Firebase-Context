// import { createUserWithEmailAndPassword } from 'firebase/auth';
import React, { use, useState } from 'react';
import { Link } from 'react-router';
// import { auth } from '../../authentication.init';
import { Authcontext } from '../../component/context/Authcontext';


const Signup = () => {
    //   const value=use(Authcontext)
    //   console.log(value);

    // const [error,setError]=useState('');
    // const handleSubmit=(e)=>{
    //     e.preventDefault();
    //     const email=e.target.email.value;
    //     const pass=e.target.pass.value;
    //     console.log(email,pass);
    //     createUserWithEmailAndPassword(auth,email,pass).then(res=>console.log(res.user)).catch(err=>console.log(err))
    // }
    const {detail}=use(Authcontext)
    const handleSubmit=(e)=>{
        e.preventDefault();
        const email=e.target.email.value;
        const pass=e.target.pass.value;
         detail(email,pass).then(res=>console.log(res.user)).catch(err=>console.log(err))
    }
    return (
        <div>
            <div class="hero bg-base-200 min-h-screen">
  <div class="hero-content flex-col lg:flex-row-reverse">
    <div class="text-center lg:text-left">
      <h1 class="text-5xl font-bold">Registration here!</h1>
      
    </div>
    <div class="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
      <div class="card-body">
       <form onSubmit={handleSubmit}>
         <fieldset class="fieldset">
          <label class="label">Email</label>
          <input type="email" class="input" placeholder="Email" name='email'/>
          <label class="label">Password</label>
          <input type="password" class="input" placeholder="Password" name='pass' />
          
          <button class="btn btn-neutral mt-4">Sign Up</button>
          <div className='text-[16px] text-center'>
            <p>Already have an account? <Link to={'/login'} className='text-blue-500 hover:text-blue-800 hover:underline'>Log in</Link></p>
          </div>
        </fieldset>
       </form>
      </div>
    </div>
  </div>
</div>
        </div>
    );
};

export default Signup;