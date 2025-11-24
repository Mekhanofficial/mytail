
import { useState } from "react";
import "./App.css";
import { checkAuthStatus, loginUser, logoutUser } from "./services/authService";
import Products from "./components/product/products";

function App() {


  const [isloggedIn, setIsloggedIn] = useState(checkAuthStatus())
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleLogin = () => {
    loginUser()
    setIsloggedIn(true)
  }

  const handleLogout = () => {
    logoutUser()
    setIsloggedIn(false)
  }
  return (
    <>
    {isloggedIn ?
     <>
         <p>Welcome back! you are logged in...</p>
    {isloggedIn ? <Products/>: null}
   
     <button onClick={handleLogout} className="dark">Logout</button>
     
     </> :
    <> 
    <p>Please log in to access product...</p>
       <input type="email" placeholder="Email e.g user@gmail.com" value={email} onChange={(e) => setEmail(e.target.value)} />
      <br />
      <input type="password" placeholder="Enter password" value={password} onChange={(e)=> setPassword(e.target.value)} />
    <button onClick={handleLogin} className="light">Login</button> 
    </>}
    </>
  );
}

export default App;
