import { Logo } from "@/components/icons";
import { LoginForm } from "./login-form";

export default function AdminLoginPage() {
  return (
    <div className="mx-auto max-w-sm px-5 py-24">
      <Logo />
      <h1 className="mt-8 text-3xl text-ink">Admin sign in</h1>
      <p className="mt-1 text-ink-soft">See bookings and job seeker registrations.</p>
      <LoginForm />
    </div>
  );
}
