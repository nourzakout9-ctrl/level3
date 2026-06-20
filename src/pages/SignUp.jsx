import Footer from "../components/Footer";
import Header from "../components/Header";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/Config";
import { useState } from 'react';
import { useNavigate } from "react-router";
export default function SignUp() {
    let navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
      const [errorr, setErrorr] = useState(false);

  const [MessageErrorr, setMessageErrorr] = useState("");
  return (
    <div>
      <Helmet>
        <title>Sign Up Page</title>
      </Helmet>
      <Header />
      <main>
        <form>
          <input onChange={(eo) => {
            setEmail(eo.target.value)
          }
          }
           required placeholder="email" type="email" />
          <input onChange={(eo) => {
            setPassword(eo.target.value)
          }
          }
          required placeholder="password" type="password" />
          <button
            onClick={(eo) => {
              eo.preventDefault();
              createUserWithEmailAndPassword(auth, email, password)
                .then((userCredential) => {
                  // Signed up
                  const user = userCredential.user;
                  navigate("/");
                  // ...
                  console.log("success")
                })
                .catch((error) => {
                  const errorCode = error.code;
                  const errorMessage = error.message;
                  // ..
                  setErrorr(true);
                   switch(errorCode){
                  case "auth/invalid-email":
                    setMessageErrorr("wrong email");
                  break;
                  case "auth/invalid-credential":
                     setMessageErrorr("wrong password");
                  break;
                  case "auth/too-many-requests":
                       setMessageErrorr("try later!");
                  break;
                  case "auth/missing-password":
                       setMessageErrorr("enter password");
                  break;
                    case "auth/weak-password":
                       setMessageErrorr("weak password");
                  break;
                  default: 
setMessageErrorr("error");
                 }
                });
            }}
          >
            Sign up
          </button>
          <p className="account">
            <Link to="/Signin">Sin In</Link>
          </p>
                    {errorr && <p>{MessageErrorr}</p> }

        </form>
      </main>
      <Footer />
    </div>
  );
}