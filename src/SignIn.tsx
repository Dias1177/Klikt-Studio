// import { useState } from "react";
// import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
// import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";
// import { Mail, Lock } from "lucide-react";

// const firebaseConfig = {
//   apiKey: "AIzaSyByXpifsspV5xyVWnXmFjgiG77h9oxKqI4",
//   authDomain: "siteforprogrammers.firebaseapp.com",
//   projectId: "siteforprogrammers",
//   storageBucket: "siteforprogrammers.firebasestorage.app",
//   messagingSenderId: "282757996683",
//   appId: "1:282757996683:web:c2e0eafa062de7bc72f48e",
//   measurementId: "G-T2S44DC3M3"
// };

// const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);
// const auth = getAuth(app);
// const provider = new GoogleAuthProvider();

// function SignIn() {
//   const [user, setUser] = useState(null);

//   const handleGoogleLogin = () => {
//     signInWithPopup(auth, provider)
//       .then((result) => {
//         const loggedUser = {
//           name: result.user.displayName,
//           email: result.user.email,
//           photo: result.user.photoURL,
//         };
//         setUser(loggedUser);
//         alert(`Добро пожаловать, ${loggedUser.name}!`);
//       })
//       .catch((error) => {
//         console.error("Ошибка авторизации:", error);
//         alert("Не удалось войти через Google");
//       });
//   };

//   const handleLogout = () => {
//     signOut(auth).then(() => setUser(null));
//   };

//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');

//   const truePassword = "12345678";
//   const trueEmail = "dias@gmail.com";

//   const handleSendButton = () => {
//     if (email === trueEmail && password === truePassword) {
//       alert("Успешный вход!");
//     } else {
//       alert("Неправильный email или пароль");
//     }
//   }

//   return (
//     <div className="flex items-center justify-center h-screen bg-violet-900">
//       <div className="bg-white rounded-xl p-6 w-80">
        

//         {!user ? (
//           <div className="flex flex-col items-center justify-center">
//             <h2 className="text-2xl font-bold text-center mb-4">SIGN UP</h2>

//             <div className="relative mb-4">
//               <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
//               <input
//                 type="email"
//                 placeholder="Email"
//                 className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl focus:ring-indigo-500 focus:outline-none focus:ring-2"
//               />
//             </div>

//             <div className="relative mb-6">
//               <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
//               <input
//                 type="password"
//                 placeholder="Password"
//                 className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl focus:ring-indigo-500 focus:outline-none focus:ring-2"
//               />
//             </div>
    
//             <button
//               onClick={handleSendButton}
//               className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-900 transition"
//             >
//               SIGN UP
//             </button>

//             <p className="text-center text-0.5xl text-gray-400 py-5">Or Sign Up Using</p>

//             <button
//               onClick={handleGoogleLogin}
//               className="w-12 bg-red-500 text-white text-bold text-2xl py-2 rounded-full hover:bg-red-900 transition"
//             >
//               G
//             </button>
//           </div>
//         ) : (
//           <div>
//             <img
//               src={user.photo}
//               alt="avatar"
//               className="w-16 h-16 rounded-full mx-auto mb-3"
//             />
//             <h3 className="font-bold">{user.name}</h3>
//             <p className="text-gray-600 text-sm">{user.email}</p>

//             <button
//               onClick={handleLogout}
//               className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg hover:bg-gray-800 transition"
//             >
//               Logout
//             </button>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// export default SignIn;




import { useState } from "react";
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";
import { Mail, Lock } from "lucide-react";
import { div } from "framer-motion/client";

const firebaseConfig = {
  apiKey: "AIzaSyByXpifsspV5xyVWnXmFjgiG77h9oxKqI4",
  authDomain: "siteforprogrammers.firebaseapp.com",
  projectId: "siteforprogrammers",
  storageBucket: "siteforprogrammers.firebasestorage.app",
  messagingSenderId: "282757996683",
  appId: "1:282757996683:web:c2e0eafa062de7bc72f48e",
  measurementId: "G-T2S44DC3M3"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

function SignIn() {
  const [user, setUser] = useState(null);

  const handleGoogleLogin = () => {
    signInWithPopup(auth, provider)
      .then((result) => {
        const loggedUser = {
          name: result.user.displayName,
          email: result.user.email,
          photo: result.user.photoURL,
        };
        setUser(loggedUser);
        alert(`Добро пожаловать, ${loggedUser.name}!`);
      })
      .catch((error) => {
        console.error("Ошибка авторизации:", error);
        alert("Не удалось войти через Google");
      });
  };

  const handleLogout = () => {
    signOut(auth).then(() => setUser(null));
  };

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const truePassword = "12345678";
  const trueEmail = "dias@gmail.com";

  const handleSendButton = () => {
    if (email === trueEmail && password === truePassword) {
      alert("Успешный вход!");
    } else {
      alert("Неправильный email или пароль");
    }
  }

  return (
    <div className="flex">
      <div className="flex items-center justify-center basis-6/10 h-screen bg-white">
        <div className="bg-white rounded-xl p-6 w-130">
          <div className="flex flex-col items-left justify-left">
            <h2 className="text-[60px] text-[#5e00c3] font-bold mb-2">Sign Up</h2>
            <p className="mb-10 text-[#5e00c3]">Please enter login details below</p>

            <div className="relative mb-6">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="email"
                placeholder="Email"
                className="w-full h-16 pl-10 pr-3 py-3 border border-gray-300 rounded-xl focus:ring-indigo-500 focus:outline-none focus:ring-2 shadow-md"
              />
            </div>

            <div className="relative mb-8">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="password"
                placeholder="Password"
                className="w-full h-16 pl-10 pr-3 py-3 border border-gray-300 rounded-xl focus:ring-indigo-500 focus:outline-none focus:ring-2 shadow-md"
              />
            </div>

            <div className="flex items-center justify-end mb-8">
              <p className="text-gray-500 hover:text-purple-600 cursor-pointer">Forgot password?</p>
            </div>
    
            <button
              onClick={handleSendButton}
              className="w-full h-15 bg-[#5e00c3] text-white py-2 transition rounded-lg shadow-md hover:opacity-80"
            >
              Sign Up
            </button>

            <p className="text-center text-0.5xl text-gray-400 py-5">Or</p>
            
            <button
              className="w-full h-15 bg-white border-2 border-gray-300 text-bold-900 text-black py-2 transition rounded-lg hover:bg-gray-100"
            >
              Sign Up With Google
            </button>
          </div>
        </div>
      </div>
      <div className="flex flex-col items-center justify-center m-5 bg-[#363636] h-screen-20 basis-4/10 rounded-[15px] rounded-bl-[80px]">
        <img className="w-100 mb-6" src="../public/images/logo2.png" />
      </div>
    </div>
  );
}

export default SignIn;