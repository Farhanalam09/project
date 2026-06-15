import { registerUser, loginUser, logoutUser, getCurrentUser } from './lib/api.js'
import { createBrowserRouter, RouterProvider } from "react-router-dom"
import { useState, useEffect } from 'react'
import Login from '../components/Login/Login.jsx'
import Signup from '../components/SignUp/SignUp.jsx'
import Home from '../components/Home/Home.jsx'

// ✅ move router OUTSIDE
const router = (handleLogin, handleSignup, user, message) =>
  createBrowserRouter([
    {
      path: "/",
      element: (
        <Login
          onLogin={handleLogin}
          message={message}
        />
      )
    },
    {
      path: "/signup",
      element: (
        <Signup
          onSignup={handleSignup}
          message={message}
        />
      )
    },
    {
      path: "/home",
      element: (
        <Home user={user} />
      )
    }
  ]);

function App() {
  const [user, setUser] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const hasToken = document.cookie.includes("accessToken");

        if (hasToken) {
          const response = await getCurrentUser();
          setUser(response.data);
        }
        
      } catch (error) {
        setUser(null);
      }
    };
    fetchUser();
  }, []);

  const handleLogin = async (Username, password) => {
    try {
      const response = await loginUser({
        userName: Username,
        password
      });
      setUser(response.data.user);
      setMessage("");
      return response.data.user;
    } catch (error) {
      setMessage(error.message);
      return false;
    }
  };

  const handleSignup = async (formData) => {
    try {
      await registerUser(formData);
      setMessage("");
      return true;
    } catch (error) {
      setMessage(error.message);
      return false;
    }
  };

  // ✅ create router once per render safely
  const appRouter = router(handleLogin, handleSignup, user, message);

  return <RouterProvider router={appRouter} />;
}

export default App;
// import { useMemo } from "react";
// import { registerUser, loginUser, logoutUser, getCurrentUser } from './lib/api.js'
// import { createBrowserRouter, RouterProvider } from "react-router-dom"
// import { useState, useEffect } from 'react'
// import Login from '../components/Login/Login.jsx'
// import Signup from '../components/SignUp/SignUp.jsx'
// import Home from '../components/Home/Home.jsx'

// function App() {
//   const [user, setUser] = useState(null);
//   const [message, setMessage] = useState("");

//   useEffect(() => {
//     const fetchUser = async () => {
//       try {
//         const response = await getCurrentUser();
//         setUser(response.data);
//       } catch {
//         setUser(null);
//       }
//     };
//     fetchUser();
//   }, []);

//   const handleLogin = async (Username, password) => {
//     try {
//       const response = await loginUser({
//         userName: Username,
//         password
//       });
//       setUser(response.data.user);
//       setMessage("");
//       return response.data.user;
//     } catch (error) {
//       setMessage(error.message);
//       return false;
//     }
//   };

//   const handleSignup = async (formData) => {
//     try {
//       await registerUser(formData);
//       setMessage("");
//       return true;
//     } catch (error) {
//       setMessage(error.message);
//       return false;
//     }
//   };

//   // ✅ THIS is the fix
//   const router = useMemo(() =>
//     createBrowserRouter([
//       {
//         path: "/",
//         element: (
//           <Login
//             onLogin={handleLogin}
//             message={message}
//           />
//         )
//       },
//       {
//         path: "/signup",
//         element: (
//           <Signup
//             onSignup={handleSignup}
//             message={message}
//           />
//         )
//       },
//       {
//         path: "/home",
//         element: (
//           <Home user={user} />
//         )
//       }
//     ])
//   , [user, message]); // dependencies

//   return <RouterProvider router={router} />;
// }

// export default App