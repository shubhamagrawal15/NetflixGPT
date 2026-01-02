import Header from "./Header";
import { NETFLIX_BACKGROUND_LOGO } from "../Utils/constants";
import { useRef, useState } from "react";
import { checkValidData } from "../Utils/validate";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile
} from "firebase/auth";
import { auth } from "../Utils/firebase";

import { useDispatch } from "react-redux";
import { addUser } from "../Utils/userSlice";

const Login = () => {
  const [isSignInForm, setIsSignInForm] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);
  const name = useRef(null);
  const email = useRef(null);
  const password = useRef(null);
  const dispatch = useDispatch();

  const toggleSignInForm = () => {
    setIsSignInForm(!isSignInForm);
  };

  const handleBtnClick = () => {
    // validate the form data
    const message = checkValidData(email.current.value, password.current.value);
    // console.log(email.current.value);
    // console.log(password.current.value);
    console.log(message);
    setErrorMessage(message);

    if (message) return;

    // Sign in / Sign up lOgic

    if (!isSignInForm) {
      // sign up logic
      createUserWithEmailAndPassword(
        auth,
        email.current.value,
        password.current.value
      )
        .then((userCredential) => {
          // Signed up
          const user = userCredential.user;
          console.log(user);
          updateProfile(user,{displayName:name.current.value,photoURL:user.photoURL})
            .then(() => {
              // Profile updated!
              const {uid,email,displayName}=auth.currentUser;
              dispatch(addUser({uid:uid,email:email,displayName:displayName}))
              
              // ...
            })
            .catch((error) => {
              // An error occurred
              setErrorMessage(error.message)
              // ...
            });
          

          // ...
        })
        .catch((error) => {
          const errorCode = error.code;
          const errorMessage = error.message;
          setErrorMessage(errorCode + "-" + errorMessage);
          // ..
        });
    } else {
      // sign in logic
      signInWithEmailAndPassword(
        auth,
        email.current.value,
        password.current.value
      )
        .then((userCredential) => {
          // Signed in
          const user = userCredential.user;
          console.log(user);
         

          // ...
        })
        .catch((error) => {
          const errorCode = error.code;
          const errorMessage = error.message;
          setErrorMessage(errorCode + " - " + errorMessage);
        });
    }
  };

  return (
    <div>
      <Header />
      <div className="absolute">
        <img src={NETFLIX_BACKGROUND_LOGO} alt="" />
      </div>

      <form
        onSubmit={(e) => e.preventDefault()}
        className=" my-25 mx-auto right-0 left-0 w-3/12  absolute p-12 bg-black/70"
      >
        <h1 className="font-bold text-3xl py-2 text-white ">
          {isSignInForm ? "Sign In" : "Sign Up"}
        </h1>
        {!isSignInForm && (
          <input
            ref={name}
            type="text"
            placeholder="Full Name"
            className="p-3 my-4 w-full rounded-lg bg-gray-400 "
          />
        )}
        <input
          ref={email}
          type="text"
          placeholder="Email Address"
          className="p-3 my-4 w-full rounded-lg bg-gray-400 "
        />
        <input
          ref={password}
          type="password"
          placeholder="password"
          className="p-3 my-4 w-full rounded-lg bg-gray-400"
        />
        <button
          onClick={handleBtnClick}
          className="p-4 rounded-lg w-full my-4 bg-red-700 text-white "
        >
          {isSignInForm ? "Sign In" : "Sign Up"}
        </button>

        <p className="text-red-500 font-bold text-lg">{errorMessage}</p>

        <p
          className="py-6 cursor-pointer text-white"
          onClick={toggleSignInForm}
        >
          {" "}
          {isSignInForm
            ? "New to Netflix? Sign up Now"
            : "Already Registered  ? Sign In Now"}{" "}
        </p>
      </form>
    </div>
  );
};

export default Login;
