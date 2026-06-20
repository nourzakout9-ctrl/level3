import Footer from '../components/Footer';
import Header from "../components/Header";
import Content from '../components/Content';
import { Helmet} from 'react-helmet-async';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth } from "../firebase/Config";
export default function Framework() {
      const [user, loading, error] = useAuthState(auth);
  let navigate = useNavigate();
  useEffect(() => {
    if(!user){
    navigate("/")
    }})
  return (
    <>
        <Helmet>
        <title>Framework Page</title>
      </Helmet>
<Header/>
<Content data="Framework"/>
  <Footer/>
</>
  )
}