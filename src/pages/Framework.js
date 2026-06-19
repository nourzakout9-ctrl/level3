import Footer from '../components/Footer';
import Header from "../components/Header";
import Content from '../components/Content';
import { Helmet} from 'react-helmet-async';
export default function Framework() {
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