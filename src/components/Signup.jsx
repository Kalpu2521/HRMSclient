import { useState } from 'react';
import { Link } from 'react-router-dom';

const Signup = () => {
  const [signupData, setSignupData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const handleSignupChange = (event) => {
    const { name, value } = event.target;
    setSignupData((currentData) => ({
      ...currentData,
      [name]: value,
    }));
  };

  const handleSignupSubmit = (event) => {
    event.preventDefault();
    console.log(signupData);
  };

  return (
    <div className="grid grid-cols-3 gap-4">
      <div></div>
      <div className="m-auto">
        <form
          className="card w-100 h-auto border-2 border-black-100 rounded-xl shadow-xl p-6"
          onSubmit={handleSignupSubmit}
        >
          <h1 className="text-2xl font-bold text-center">Signup</h1>
          <div className="card-body w-80 h-auto m-auto mt-8">
            <div className="mb-4">
              <label className="text-lg font-medium">First Name</label>
              <div>
                <input
                  className="w-full border border-grey-300 h-8 rounded-md px-2"
                  type="text"
                  name="firstName"
                  value={signupData.firstName}
                  onChange={handleSignupChange}
                />
              </div>
            </div>
            <div className="mb-4">
              <label className="text-lg font-medium">Last Name</label>
              <div>
                <input
                  className="w-full border border-grey-300 h-8 rounded-md px-2"
                  type="text"
                  name="lastName"
                  value={signupData.lastName}
                  onChange={handleSignupChange}
                />
              </div>
            </div>
            <div className="mb-4">
              <label className="text-lg font-medium">Email</label>
              <div>
                <input
                  className="w-full border border-grey-300 h-8 rounded-md px-2"
                  type="email"
                  name="email"
                  value={signupData.email}
                  onChange={handleSignupChange}
                />
              </div>
            </div>
            <div className="mb-4">
              <label className="text-lg font-medium">Password</label>
              <div>
                <input
                  className="w-full border border-grey-300 h-8 rounded-md px-2"
                  type="password"
                  name="password"
                  value={signupData.password}
                  onChange={handleSignupChange}
                />
              </div>
            </div>
            <div className="mb-4">
              <label className="text-lg font-medium">Confirm Password</label>
              <div>
                <input
                  className="w-full border border-grey-300 h-8 rounded-md px-2"
                  type="password"
                  name="confirmPassword"
                  value={signupData.confirmPassword}
                  onChange={handleSignupChange}
                />
              </div>
            </div>
          </div>
          <button type="submit" className="w-full bg-blue-500 text-white h-10 rounded-md mt-4">
            Create Account
          </button>
          <div className="mt-4 text-center">
            <Link to="/login">Already have an account? Login</Link>
          </div>
        </form>
      </div>
      <div></div>
    </div>
  )
}

export default Signup;