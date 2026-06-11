import "./App.css";
import {useAuth0} from "@auth0/auth0-react";

function App() {
 
const {user,loginWithRedirect,isAuthenticated,logout,loginWithRedirect: login, } =useAuth0();

const signup = () =>
    login({ authorizationParams: { screen_hint: "signup" } });

  return (
    <div className="container">
      <div className="overlay">
        <div className="card">
        
          <p>Sign in to continue your journey</p>
          {isAuthenticated && <h3>Hello {user.name}</h3>}
            {isAuthenticated ? (
              <>
                <h1>{user.Profile}</h1>
               <p>Logged in {user.email}</p>
              <button className="logout-btn" onClick={(e)=>logout()}>
             Logout
            </button>
            </>)
            :( <>
          <button className="google-btn"  onClick ={(e)=>loginWithRedirect()}>
            
            <img
              src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
              alt="Google"
            />
            Login
          
          </button>

          <div className="divider">
            <span>OR</span>
          </div>
          <button className="Signup-btn" onClick={signup}>
            Sign up
          </button>
          </>
        )}

          

          

          
        </div>
      </div>
    </div>
  );
}

export default App;

