import Footer from '../components/Footer';
import Header from "../components/Header";
import Content from '../components/Content';
import { Helmet} from 'react-helmet-async';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth } from "../firebase/Config";
export default function Tips() {
      const [user, loading, error] = useAuthState(auth);
  let navigate = useNavigate();
  useEffect(() => {
    if(!user){
    navigate("/")
    }})
  return (
    <>
        <Helmet>
        <title>Tips Page</title>
      </Helmet>
  <Header/>
  <Content data="Tips" developer="malak"/>
<Footer/>
</>
  )
}