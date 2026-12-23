import React from "react";
import { useForm } from "react-hook-form";

function Register() {

  // Handles form inputs, submission and reset
  const { register, handleSubmit, reset } = useForm();

  // Handles user registration
  let registerLogics = (userdata) => {

    // Gets existing users from local storage
    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Adds the new user to the array
    users.push(userdata);

    // Saves updated users in local storage
    localStorage.setItem("users", JSON.stringify(users));

    alert("Registration successful!");
    reset(); // Clears the form after registration
  };

  return (
    <>
      {/* Submits the form using registerLogics */}
      <form onSubmit={handleSubmit(registerLogics)}>

        {/* User name input */}
        <input
          type="text"
          placeholder="Enter User name"
          {...register("name", { required: true })}
        />
        <br></br>

        {/* Password input */}
        <input
          type="password"
          placeholder="Enter Password"
          {...register("password", { required: true })}
        />
        <br></br>

        {/* Email input */}
        <input
          type="email"
          placeholder="Enter Email Address"
          {...register("email", { required: true })}
        />
        <br></br>

        {/* Phone number input */}
        <input
          type="number"
          placeholder="Phone Number"
          {...register("phone", { required: true })}
        />
        <br></br>

        <button type="submit"> Register </button>
      </form>
    </>
  );
}

export default Register;