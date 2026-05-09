import { LoginForm, SignupForm } from "./Auth";

import { login, signUp } from "../services/api";

 function AuthContainer() {
  const handleLogin = async (data) => {
    const res = await login(data);
    localStorage.setItem("token", res.token);
    console.log(res.token)
  };

  const handleSignup = async (data) => {
    const res = await signUp(data);
    console.log(res);
  };

  return (
    <div style={{ display: "flex", gap: 20 }}>
      <LoginForm onLogin={handleLogin} />
      <SignupForm onSignup={handleSignup} />
    </div>
  );
}

export default AuthContainer;
