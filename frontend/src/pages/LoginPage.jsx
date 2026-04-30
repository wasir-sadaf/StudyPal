import { Link, Navigate, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useAuth } from "../context/AuthContext";

export const LoginPage = () => {
  const navigate = useNavigate();
  const { token, login } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm({
    defaultValues: {
      email: "",
      password: "",
      remember: true
    }
  });

  if (token) {
    return <Navigate to="/" replace />;
  }

  const onSubmit = async (values) => {
    await login({ email: values.email, password: values.password }, values.remember);
    navigate("/");
  };

  return (
    <div className="surface p-8">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-600">Login</p>
      <h1 className="mt-4 text-3xl font-bold">Welcome back to StudyPal</h1>
      <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Sign in to manage your tasks, notes, routines, and study plan.</p>

      <form className="mt-8 space-y-4" onSubmit={handleSubmit(onSubmit)}>
        <div>
          <input className="input" placeholder="Email address" {...register("email", { required: "Email is required." })} />
          {errors.email ? <p className="mt-1 text-xs text-red-500">{errors.email.message}</p> : null}
        </div>
        <div>
          <input className="input" type="password" placeholder="Password" {...register("password", { required: "Password is required." })} />
          {errors.password ? <p className="mt-1 text-xs text-red-500">{errors.password.message}</p> : null}
        </div>
        <div className="flex items-center justify-between gap-4 text-sm">
          <label className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
            <input type="checkbox" {...register("remember")} />
            Remember me
          </label>
          <button type="button" className="font-medium text-brand-600">
            Forgot password
          </button>
        </div>
        <button className="btn-primary w-full" disabled={isSubmitting}>
          {isSubmitting ? "Signing in..." : "Sign In"}
        </button>
      </form>

      <p className="mt-6 text-sm text-slate-500 dark:text-slate-400">
        New here?{" "}
        <Link to="/register" className="font-semibold text-brand-600">
          Create an account
        </Link>
      </p>
    </div>
  );
};
