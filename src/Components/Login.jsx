import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [logindata, setLogData] = useState({});
  const [error, setError] = useState({});
  const navigate = useNavigate();

  const handleLogin = (e) => {
    const { name, value } = e.target;
    setLogData({ ...logindata, [name]: value });
  };

  const handleValidate = (loginData) => {
    const formerror = {};

    if(!loginData.email){
      formerror.email="Email is Required"
    }
    else if(!loginData.password){
      formerror.password="password required"
    }
    else if(!loginData.confirmPassword){
      formerror.confirmPassword="confirm password required"
    }
    else if(Object.keys(formerror).length===0){
      console.log("api ",loginData);
      navigate('/admin/dashboard');
    }
    setError(formerror);
  };

  const handleClick = (e) => {
    e.preventDefault();
    handleValidate(logindata);
  }
  
  return (
    <div className="grid grid-cols-3 gap-4">
      <div></div>
      <div className="m-auto">
        <form className="card w-100 h-150 border-2 border-black-100 rounded-xl shadow-xl" onSubmit={handleClick}>
          <h1 className="text-2xl font-bold text-center">Login</h1>
          <div className="card-body w-80 h-100 m-auto mt-8">
            <div className="mb-4">
              <label className="text-lg font-medium">Email</label>
              <div>
                <input className="w-full border border-grey-300 h-8 rounded-md" type="email" onChange={handleLogin} name="email" />
                {error.email && <p className="text-red-500 text-sm mt-1">{error.email}</p>}
              </div>
            </div>
            <div className="mb-4">
              <label className="text-lg font-medium">Password</label>
              <div>
                <input className="w-full border border-grey-300 h-8 rounded-md" type="password" onChange={handleLogin} name="password"   />
                {error.password && <p className="text-red-500 text-sm mt-1">{error.password}</p>}
              </div>
            </div>
            <div className="mb-4">
              <label className="text-lg font-medium">Confirm Password</label>
              <div>
                <input className="w-full border border-grey-300 h-8 rounded-md" type="password" onChange={handleLogin} name="confirmPassword" />
                {error.confirmPassword && <p className="text-red-500 text-sm mt-1">{error.confirmPassword}</p>}
              </div>
            </div>
          </div>
          <button className="w-full bg-blue-500 text-white h-10 rounded-md mt-4" type="submit">Login</button>
          <div className="mt-4 text-center">
            <Link to="/signup">Don't have an account? Sign up</Link>
          </div>
        </form>
      </div>
      <div></div>
    </div>
  )
}

export default Login