type UserPageProps = {
  email: string;
  onSignOut: () => void;
};

export default function UserPage({ email, onSignOut }: UserPageProps) {
  const firstName = email.split("@")[0]?.split(/[._-]/)[0] || "there";

  return (
    <section className="panel user-panel" aria-labelledby="user-title">
      <div className="user-topline">
        <div className="brand-lockup">
          <span className="brand-mark small" aria-hidden="true">N</span>
          <span className="brand-name">Northstar</span>
        </div>
        <button className="text-button" type="button" onClick={onSignOut}>
          Sign out <span aria-hidden="true">↗</span>
        </button>
      </div>

      <div className="user-content">
        <div className="avatar" aria-hidden="true">
          {email.charAt(0).toUpperCase()}
        </div>
        <p className="eyebrow">YOUR SPACE</p>
        <h1 id="user-title">Good to see you, {firstName}.</h1>
        <p className="intro">
          You’re signed in for this demo as <strong>{email}</strong>.
        </p>

        <div className="welcome-card">
          <span className="welcome-symbol" aria-hidden="true">✦</span>
          <div>
            <h2>You’re all set</h2>
            <p>Your sign-in details stay only in this page’s temporary state.</p>
          </div>
        </div>
      </div>
      <p className="user-disclaimer">
        This demo does not create an account or authenticate your identity.
      </p>
    </section>
  );
}
