import { useState } from "react";
import "./RegistrationForm.css";

export const RegistrationForm = () => {
  const [users, setUsers] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    phoneNo: "",
  });

  const handleRegistrationFormInputs = (event) => {
    const { name, value } = event.target;

    setUsers((previous) => ({ ...previous, [name]: value }));
  };

  const handleRegistrationFormSubmit = (event) => {
    event.preventDefault();
    console.log(users);
    setUsers({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    phoneNo: "",
  });
  };

  return (
    <section className="container">
      <header>
        <p>
          Hello, my name is <span>{`${users.firstName} ${users.lastName}`}</span> .My email address is
          <span> {users.email}</span> and my phone number is <span>{users.phoneNo}</span>
        </p>
      </header>

      <form onSubmit={handleRegistrationFormSubmit}>
        <div className="signupCard">
          <h1>Sign Up</h1>
          <p>Please fill in this form to create an account</p>

          <div className="input-fields">
            <label htmlFor="firstName">First Name</label>
            <input
              type="text"
              name="firstName"
              placeholder="Enter First Name"
              value={users.firstName}
              onChange={handleRegistrationFormInputs}
              required
            />
          </div>

          <div className="input-fields">
            <label htmlFor="lastName">Last Name</label>
            <input
              type="text"
              name="lastName"
              placeholder="Enter Last Name"
              value={users.lastName}
              onChange={handleRegistrationFormInputs}
              required
            />
          </div>

          <div className="input-fields">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter Email"
              value={users.email}
              onChange={handleRegistrationFormInputs}
              required
            />
          </div>

          <div className="input-fields">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter Password"
              value={users.password}
              onChange={handleRegistrationFormInputs}
              required
            />
          </div>

          <div className="input-fields">
            <label htmlFor="phoneNo">Phone Number</label>
            <input
              type="text"
              name="phoneNo"
              placeholder="Enter Phone Number"
              value={users.phoneNo}
              onChange={handleRegistrationFormInputs}
              required
            />
          </div>

          <p>
            By creating an account you agree to our{" "}
            <a href="#">Terms and Privacy</a>
          </p>

          <input type="submit" className="btn" value="Sign Up" />
        </div>
      </form>
    </section>
  );
};
