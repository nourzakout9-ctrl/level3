import Footer from '../components/Footer';
import Header from "../components/Header";
import { Helmet} from 'react-helmet-async';
import { Link} from "react-router";
export default function SignIn() {
  return (
    <div>
              <Helmet>
              <title>Sign In Page</title>
            </Helmet>
      <Header/>
      <main>
<form>
  <input required placeholder='email' type='email'/>
  <input required placeholder='password' type='password'/>
<button>Sign in</button>
<p className='account'><Link to="/Signup">Sin Up</Link></p>
</form>
      </main>
        <Footer/>
    </div>
  )
}