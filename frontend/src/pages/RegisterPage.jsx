import { Link, Navigate, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useAuth } from "../context/AuthContext";

export const RegisterPage = () => {
  const navigate = useNavigate();
  const { token, register: registerUser } = useAuth();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting }
  } = useForm();

  if (token) {
    return <Navigate to="/" replace />;
  }

  const password = watch("password");

  const onSubmit = async (values) => {
    await registerUser({
      name: values.name,
      email: values.email,
      password: values.password
    });
    navigate("/");
  };

  return (
    <div className="surface p-8">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-600">Register</p>
      <h1 className="mt-4 text-3xl font-bold">Create your StudyPal workspace</h1>
      <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Start with a clean dashboard for academics, routines, and planning.</p>

      <form className="mt-8 space-y-4" onSubmit={handleSubmit(onSubmit)}>
        <div>
          <input className="input" placeholder="Full name" {...register("name", { required: "Name is required." })} />
          {errors.name ? <p className="mt-1 text-xs text-red-500">{errors.name.message}</p> : null}
        </div>
        <div>
          <input className="input" placeholder="Email address" {...register("email", { required: "Email is required." })} />
          {errors.email ? <p className="mt-1 text-xs text-red-500">{errors.email.message}</p> : null}
        </div>
        <div>
          <input
            className="input"
            type="password"
            placeholder="Password"
            {...register("password", {
              required: "Password is required.",
              minLength: { value: 8, message: "Password should be at least 8 characters." }
            })}
          />
          {errors.password ? <p className="mt-1 text-xs text-red-500">{errors.password.message}</p> : null}
        </div>
        <div>
          <input
            className="input"
            type="password"
            placeholder="Confirm password"
            {...register("confirmPassword", {
              validate: (value) => value === password || "Passwords do not match."
            })}
          />
          {errors.confirmPassword ? <p className="mt-1 text-xs text-red-500">{errors.confirmPassword.message}</p> : null}
        </div>
        <button className="btn-primary w-full" disabled={isSubmitting}>
          {isSubmitting ? "Creating account..." : "Create Account"}
        </button>
      </form>

      <p className="mt-6 text-sm text-slate-500 dark:text-slate-400">
        Already have an account?{" "}
        <Link to="/login" className="font-semibold text-brand-600">
          Sign in
        </Link>
      </p>
    </div>
  );
};
