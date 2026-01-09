// app/login/page.tsx

import { login, signup } from './actions';
import AuthButton from "@/app/components/auth-button"

export default function LoginPage() {
  return (
    <div className='grid gap-2'>
      <form>
        <label htmlFor="email">Email:</label>
        <input id="email" name="email" type="email" required />
        <label htmlFor="password">Password:</label>
        <input id="password" name="password" type="password" required />
        <button formAction={login}>Log in</button>
        <button formAction={signup}>Sign up</button>
      </form>
      <AuthButton/>
    </div>
  );
}