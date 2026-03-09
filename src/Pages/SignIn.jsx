import { useState } from 'react';
import AuthHeader from '../components/common/AuthHeader';
import AuthForm from '../components/common/AuthForm';
import AuthFooter from '../components/common/AuthFooter';

export default function SignIn() {
  const [email, setEmail] = useState('');

  return (
    <div className="signin-page">
      <AuthHeader />
      
      <div className="signin-body">
        <div className="signin-card">
          <AuthForm
            title="Sign in to Coinbase"
            email={email}
            setEmail={setEmail}
            buttonText="Continue"
            showSocialButtons={true}
            showPasskeyButton={true}
          >
            <AuthFooter showSignUpLink={true} showSignInLink={false} />
          </AuthForm>
        </div>
      </div>
    </div>
  );
}