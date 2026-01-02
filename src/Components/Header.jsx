import { useNavigate } from "react-router-dom";
import { NETFLIX_LOGO, userIcon } from "../Utils/constants";
import { signOut } from "firebase/auth";
import { useDispatch, useSelector } from "react-redux";
import { auth } from "../Utils/firebase";
import { useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { addUser,removeUser } from "../Utils/userSlice";
import chatgptIcon from "../assets/icons8-chatgpt-50.png";
import { toggleGptSearchView } from "../Utils/gptSlice";
import { SUPPORTED_LANGUAGES } from "../Utils/constants";
import { changeLanguage } from "../Utils/configSlice";


const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((store) => store.user);
  const showGptSearch = useSelector((store)=>store.gpt.showGptSearch)
  

  const handleLanguageChange = (e)=>{
  dispatch(changeLanguage(e.target.value))
  }
  const handleGptSearchClick =()=>{
    // Toggle GPT search
    dispatch(toggleGptSearchView())
  }

  const handleSignOut = () => {
    signOut(auth)
      .then(() => {
        // Sign-out successful.
        
      })
      .catch((error) => {
        // An error happened.
        navigate("/error");
      });
  };

  useEffect(() => {
   const unsubscribe= onAuthStateChanged(auth, (user) => {
      if (user) {
        // user is Signed In
        const { uid, email, displayName } = auth.currentUser;
        dispatch(addUser({ uid: uid, email: email, displayName: displayName }));
        navigate("/browse");
      } else {
        // User is signed out
        dispatch(removeUser());
        navigate("/");
      }
    });
    // unsubscribe whne component unmounts
    return ()=> unsubscribe();
  }, []);

  return (
    <div className=" flex bg-black sm:bg-blue-900 md:bg-black bg-gradient-to-b from-black z-10 w-screen px-8 py-2 justify-between  absolute z-10 flex-col md:flex-row  ">
      <img className="w-44 mx-auto md:mx-0" src={NETFLIX_LOGO} alt="" />

      {user && (
        <div className="flex p-2">
          {showGptSearch && <select className="bg-gray-900 text-white m-2 p-2 " onChange={handleLanguageChange}>
            {SUPPORTED_LANGUAGES.map((lang)=><option key={lang.identifer} value={lang.identifer}>{lang.name}</option>)}
          </select>}
        <button  onClick={handleGptSearchClick} className="py-2 px-4 cursor-pointer text-white" >
         {showGptSearch?"HomePage": <img className="bg-white rounded-lg mx-4" src={chatgptIcon} alt="" /> } 
        </button>
          <img className="w-12 h-12 " src={userIcon} alt="" />
          <button onClick={handleSignOut} className="text-white font-bold">
            (Sign Out)
          </button>
        </div>
      )}
    </div>
  );
};

export default Header;
