import { useState } from 'react';
import AuthHeader from '../components/common/AuthHeader';
import AuthForm from '../components/common/AuthForm';
import AuthFooter from '../components/common/AuthFooter';

export default function SignUp() {
  const [email, setEmail] = useState('');

  return (
    <div className="signin-page">
      <AuthHeader />

      <div className="signin-body">
        <div className="signin-card">
          <AuthForm
            title="Create your account"
            subtitle="Access all that Coinbase has to offer with a single account."
            email={email}
            setEmail={setEmail}
            buttonText="Continue"
            showSocialButtons={true}
            showPasskeyButton={false}
            socialLabel="Sign up"
          >
            <AuthFooter 
              showSignUpLink={false} 
              showSignInLink={true}
              showSignUpNotice={true}
            />
          </AuthForm>
        </div>
      </div>
    </div>
  );
}