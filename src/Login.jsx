import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

function Login() {

  // Gets form methods to register inputs, submit data and reset the form
  let { register, handleSubmit, reset } = useForm();

  // Used to navigate after successful login
  let navigate = useNavigate();

  // Handles the login process using entered user details
  let loginLogics = (loginData) => {

    // Gets all registered users from localStorage
    const registeredUsers = JSON.parse(localStorage.getItem("users")) || [];

    // Checks whether the entered email and password match a registered user
    const validUser = registeredUsers.find(
      (user) =>
        user.email === loginData.email && user.password === loginData.password,
    );

    // Runs when valid login details are found
    if (validUser) {

      // Stores the logged-in user's details
      localStorage.setItem("loggedInUser", JSON.stringify(validUser));

      // Redirects the user to the Veg page
      navigate("/veg");

      // Refreshes the page after login
      window.location.reload();

    } else {

      // Displays an alert when login details are incorrect
      alert("login Faillllll Please wake up check code");
    }
  };

  // Displays the login form
  return (
    <>
      <form onSubmit={handleSubmit(loginLogics)}>

        {/* Email input with required field validation */}
        <input
          type="email"
          placeholder="Email"
          {...register("email", { required: true })}
        />

        {/* Password input with required field validation */}
        <input
          type="password"
          placeholder="Password"
          {...register("password", { required: true })}
        />

        <button type="submit">Login</button>
      </form>
    </>
  );
}

export default Login;