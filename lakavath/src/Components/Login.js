/* Login Page */

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import "./Login.css";

function Login(){

  const navigate = useNavigate();   

  const [login,setLogin] = useState({
    email:"",
    password:"",
  });

  const [errors,setErrors] = useState({});

  const validate = () =>{

    let newErrors={};

    if(!/\S+@\S+\.\S+/.test(login.email))
    newErrors.email="Enter valid email";

    if(login.password.length < 6)
    newErrors.password="Password must be minimum 6 characters";

    setErrors(newErrors);

    return Object.keys(newErrors).length===0;
  };

  const handleSubmit = (e)=>{

    e.preventDefault();

    if(validate()){
      alert("Login Successful");

       navigate("/");

    }

  };

  return(

     <div className="login-page">

    <div className="form-container">
      <h2>Login</h2>

      <form onSubmit={handleSubmit}>

        <input
        type="email"
        placeholder="Email"
        onChange={(e)=>setLogin({...login,email:e.target.value})}
        />
        <p className="error">{errors.email}</p>

        <input
        type="password"
        placeholder="Password"
        onChange={(e)=>setLogin({...login,password:e.target.value})}
        />
        <p className="error">{errors.password}</p>

        <button className="btn">Login</button>

        <p>
        Don't have account? <Link to="/register">Register</Link>
        </p>

      </form>
     </div>
    </div>

  );
}


export default Login;