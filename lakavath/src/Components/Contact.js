/* Contact section  */
import React, { useState } from 'react';


import "./Contact.css";

function Contact() {

  const [contact, setContact] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [errors, setErrors] = useState({});

  const validate = () => {

    let newErrors = {};

    if(!/^[A-Za-z\s]{3,}$/.test(contact.name)){
      newErrors.name = "Name must contain at least 3 letters";
    }

    if(!/\S+@\S+\.\S+/.test(contact.email)){
      newErrors.email = "Enter valid email";
    }

    if(contact.message.length < 10){
      newErrors.message = "Message must be at least 10 characters";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {

    e.preventDefault();

    if(validate()){
      alert("Message Sent Successfully!");
    }

  };

  return(

     <div className="register-page">

    <div className="form-container">

      <h2>Contact Us</h2>

      <form onSubmit={handleSubmit}>

        <input
        type="text"
        placeholder="Your Name"
        onChange={(e)=>setContact({...contact,name:e.target.value})}
        />
        <p className="error">{errors.name}</p>

        <input
        type="email"
        placeholder="Your Email"
        onChange={(e)=>setContact({...contact,email:e.target.value})}
        />
        <p className="error">{errors.email}</p>

        <textarea
        placeholder="Your Message"
        rows="4"
        onChange={(e)=>setContact({...contact,message:e.target.value})}
        />
        <p className="error">{errors.message}</p>

        <button className="btn">Send Message</button>

      </form>

    </div>
    </div>

  );
}
export default Contact;