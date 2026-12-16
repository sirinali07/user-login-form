import { useState, type FormEvent } from "react";

type LoginFormProps = {
  onSignIn: (email: string) => void;
};

type FormValues = {
  email: string;
  password: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  const email = values.email.trim();

  if (!email) {
    errors.email = "Enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Enter an email address in the format name@example.com.";
  }

  if (!values.password) {
    errors.password = "Enter a password to continue.";
  }

  return errors;
}

export default function LoginForm({ onSignIn }: LoginFormProps) {
  const [values, setValues] = useState<FormValues>({ email: "", password: "" });
  const [errors, setErrors] = useState<FormErrors>({});

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      onSignIn(values.email.trim());
    }
  }

  function updateField(field: keyof FormValues, value: string) {
    const nextValues = { ...values, [field]: value };
    setValues(nextValues);

    if (errors[field]) {
      setErrors(validate(nextValues));
    }
  }

  return (
    <section className="panel login-panel" aria-labelledby="login-title">
      <div className="brand-mark" aria-hidden="true">
        N
      </div>
      <p className="eyebrow">WELCOME TO NORTHSTAR</p>
      <h1 id="login-title">A clearer way forward.</h1>
      <p className="intro">
        Sign in to see your personal welcome page. This is a demonstration only.
      </p>

      <form className="login-form" onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="email">Email address</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder="you@example.com"
            value={values.email}
            onChange={(event) => updateField("email", event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {errors.email && (
            <p className="field-error" id="email-error" role="alert">
              {errors.email}
            </p>
          )}
        </div>

        <div className="field">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            placeholder="Enter any password"
            value={values.password}
            onChange={(event) => updateField("password", event.target.value)}
            aria-invalid={Boolean(errors.password)}
            aria-describedby={errors.password ? "password-error" : undefined}
          />
          {errors.password && (
            <p className="field-error" id="password-error" role="alert">
              {errors.password}
            </p>
          )}
        </div>

        <button className="primary-button" type="submit">
          Continue <span aria-hidden="true">→</span>
        </button>
      </form>

      <p className="demo-note">
        <span className="note-icon" aria-hidden="true">i</span>
        Demo mode — any valid email and non-empty password will work.
      </p>
    </section>
  );
}
