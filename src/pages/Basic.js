import Footer from '../components/Footer';
import Header from "../components/Header";
import Content from '../components/Content';
import { Helmet} from 'react-helmet-async';
export default function Basic() {
  return (
    <>
    <Helmet>
        <title>Basic Page</title>
            <meta
      name="description"
      content="Basic Page"
    />
      </Helmet>
<Header/>
{/* <main className='page-content'>Basic pages</main> */}
<Content data="Basic" />
<Footer/>
</>
  )
}