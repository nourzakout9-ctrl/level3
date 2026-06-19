import Footer from '../components/Footer';
import Header from "../components/Header";
import { Helmet} from 'react-helmet-async';
import { Link} from "react-router";

export default function SignUp() {
  return (
        <div>
                  <Helmet>
                  <title>Sign Up Page</title>
                </Helmet>
          <Header/>
<main>
<form>
  <input required placeholder='email' type='email'/>
  <input required placeholder='password' type='password'/>
<button>Sign up</button>
<p className='account'><Link to="/Signin">Sin In</Link></p>
</form>
      </main>            <Footer/>
        </div>

  )
}