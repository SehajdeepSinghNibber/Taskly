"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, LockKeyhole, Mail, UserRound } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { Brand } from "@/components/landing/brand";
import { ThemeToggle } from "@/components/theme-toggle";
import { getApiError } from "@/lib/api";
import { useAuthStore } from "@/stores/authStore";

const loginSchema = z.object({
  name: z.string().optional(),
  email: z.string().trim().email("Enter a valid email address"),
  password: z.string().min(6, "Use at least 6 characters"),
});

const signupSchema = loginSchema.extend({
  name: z.string().trim().min(2, "Enter your name"),
  password: z.string().min(8, "Use at least 8 characters"),
});

type FormValues = { name?: string; email: string; password: string };

export function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const router = useRouter();
  const signup = mode === "signup";
  const [showPassword, setShowPassword] = useState(false);
  const [restoring, setRestoring] = useState(true);
  const { login, signup: createAccount, restoreSession } = useAuthStore();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(signup ? signupSchema : loginSchema),
    defaultValues: { name: "", email: "", password: "" },
  });

  useEffect(() => {
    let active = true;
    void restoreSession().then((authenticated) => {
      if (active && authenticated) router.replace("/dashboard");
      if (active) setRestoring(false);
    });
    return () => {
      active = false;
    };
  }, [restoreSession, router]);

  const onSubmit = async (values: FormValues) => {
    try {
      if (signup) {
        await createAccount({
          name: values.name ?? "",
          email: values.email,
          password: values.password,
        });
        toast.success("Your workspace is ready");
      } else {
        await login({ email: values.email, password: values.password });
        toast.success("Welcome back");
      }
      router.replace("/dashboard");
    } catch (error) {
      toast.error(
        getApiError(
          error,
          signup
            ? "We could not create your account"
            : "We could not sign you in",
        ),
      );
    }
  };

  return (
    <main className="auth-page">
      <div className="auth-topbar">
        <Brand />
        <ThemeToggle />
      </div>
      <div className="auth-layout">
        <section className="auth-aside" aria-label="Taskly introduction">
          <div className="auth-aside-content">
            <span className="auth-aside-mark">✳</span>
            <p className="eyebrow eyebrow-light">A little room to think</p>
            <h1>
              Make space
              <br />
              for your next
              <br />
              <em>good thing.</em>
            </h1>
            <p>Keep the day in view. Let the noise fall away.</p>
          </div>
          <div className="auth-aside-footer">
            <span>Thoughtful lists for real life</span>
            <span>01 / 03</span>
          </div>
        </section>
        <section className="auth-panel">
          <div className="auth-form-wrap">
            <span className="section-index">
              {signup ? "YOUR SPACE STARTS HERE" : "GOOD TO SEE YOU AGAIN"}
            </span>
            <h2>{signup ? "Create your account" : "Welcome back"}</h2>
            <p className="auth-subtitle">
              {signup
                ? "A clear place for whatever is on your mind."
                : "Pick up where your focus left off."}
            </p>

            {restoring ? (
              <output className="auth-loading">Checking your session…</output>
            ) : (
              <form
                className="auth-form"
                onSubmit={handleSubmit(onSubmit)}
                noValidate
              >
                {signup && (
                  <div className="form-field">
                    <label htmlFor="name">Your name</label>
                    <div
                      className={`input-wrap ${errors.name ? "input-invalid" : ""}`}
                    >
                      <UserRound size={17} />
                      <input
                        id="name"
                        autoComplete="name"
                        placeholder="Alex Morgan"
                        {...register("name")}
                      />
                    </div>
                    {errors.name && (
                      <span className="field-error">{errors.name.message}</span>
                    )}
                  </div>
                )}
                <div className="form-field">
                  <label htmlFor="email">Email address</label>
                  <div
                    className={`input-wrap ${errors.email ? "input-invalid" : ""}`}
                  >
                    <Mail size={17} />
                    <input
                      id="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      {...register("email")}
                    />
                  </div>
                  {errors.email && (
                    <span className="field-error">{errors.email.message}</span>
                  )}
                </div>
                <div className="form-field">
                  <label htmlFor="password">Password</label>
                  <div
                    className={`input-wrap ${errors.password ? "input-invalid" : ""}`}
                  >
                    <LockKeyhole size={17} />
                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      autoComplete={
                        signup ? "new-password" : "current-password"
                      }
                      placeholder={
                        signup ? "At least 8 characters" : "Your password"
                      }
                      {...register("password")}
                    />
                    <button
                      className="password-toggle"
                      type="button"
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                    </button>
                  </div>
                  {errors.password && (
                    <span className="field-error">
                      {errors.password.message}
                    </span>
                  )}
                </div>
                <button
                  className="button button-orange auth-submit"
                  type="submit"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <span className="button-spinner" />{" "}
                      {signup ? "Creating your space…" : "Signing you in…"}
                    </>
                  ) : signup ? (
                    "Create account"
                  ) : (
                    "Sign in"
                  )}
                </button>
              </form>
            )}

            <p className="auth-switch">
              {signup ? "Already have an account?" : "New to Taskly?"}{" "}
              <a href={signup ? "/login/" : "/signup/"}>
                {signup ? "Log in" : "Create an account"}
              </a>
            </p>
            <p className="auth-terms">
              By continuing, you agree to keep your work in a space that’s
              yours.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
