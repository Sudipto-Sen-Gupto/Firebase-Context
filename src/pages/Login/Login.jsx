// import React, { use } from 'react';
import { use } from 'react';
import { Link } from 'react-router';
import { Authcontext } from '../../component/context/Authcontext';
// import { Authcontext } from '../../component/context/Authcontext';

const Login = () => {
    // const value=use(Authcontext);
    // console.log(value);
    // const handleSubmit=(e)=>{
    //     e.preventDefault();
    //     const email=e.target.email.value;
    //     const pass=e.target.pass.value;
    //     console.log(email,pass);
    // }
    const sign=use(Authcontext);

    const handleLogin=(e)=>{
     const {signIn}=sign
                 e.preventDefault();
                 const email=e.target.email.value;
                 const pass=e.target.pass.value;
                 signIn(email,pass).then(res=>console.log(res)).catch(err=>console.log(err))
                
    }
    return (
        <div>
            <div class="hero bg-base-200 min-h-screen">
  <div class="hero-content flex-col lg:flex-row-reverse">
    <div class="text-center lg:text-left">
      <h1 class="text-5xl font-bold">Log in</h1>
      
    </div>
    <div class="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
      <div class="card-body">
        <form onSubmit={handleLogin}>
            <fieldset class="fieldset">
          <label class="label">Email</label>
          <input type="email" class="input" placeholder="Email" name="email" />
          <label class="label">Password</label>
          <input type="password" class="input" placeholder="Password" name="pass" />
          <div><a class="link link-hover">Forgot password?</a></div>
          <button class="btn btn-neutral mt-4">Login</button>
          <div className='text-[16px] text-center'>
            <p>Create a new account? <Link to={'/signup'} className='text-blue-500 hover:text-blue-800 hover:underline'>Sign up</Link></p>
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

export default Login;