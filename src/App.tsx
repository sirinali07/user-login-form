import { useState } from "react";
import LoginForm from "./components/LoginForm";
import UserPage from "./components/UserPage";

export default function App() {
  const [signedInEmail, setSignedInEmail] = useState<string | null>(null);

  function signOut() {
    setSignedInEmail(null);
  }

  return (
    <main className="app-shell">
      {signedInEmail ? (
        <UserPage email={signedInEmail} onSignOut={signOut} />
      ) : (
        <LoginForm onSignIn={setSignedInEmail} />
      )}
      <footer className="site-footer">
        <span>Northstar</span>
        <span aria-hidden="true">·</span>
        <span>Client-side interface demo</span>
      </footer>
    </main>
  );
}
