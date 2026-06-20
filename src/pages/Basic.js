import Footer from "../components/Footer";
import Header from "../components/Header";
import { Helmet } from "react-helmet-async";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "../firebase/Config";
import Moment from "react-moment";

export default function Basic() {
  const [user, loading, error] = useAuthState(auth);
  let navigate = useNavigate();
  useEffect(() => {
    if (!user) {
      navigate("/");
    }
  });

  return (
    <>
      <Helmet>
        <title>Basic Page</title>
        <meta name="description" content="Basic Page" />
      </Helmet>
      <Header />
      {/* <main className='page-content'>Basic pages</main> */}
      {/* <Content data="Basic" /> */}
      <main>
        <div className="basic-page">
          <p>User Name: {user.displayName}</p>
          <p>Email: {user.email}</p>
          <p>
            Account Created:
            <Moment fromNow date={user.metadata.creationTime} />
          </p>
          <p>
            Last sign in: <Moment fromNow date={user.metadata.lastSignInTime} />
          </p>
          <button className="delete">Delete Acconut</button>
        </div>
      </main>
      <Footer />
    </>
  );
}