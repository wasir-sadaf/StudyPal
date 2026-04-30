import { Link } from "react-router-dom";

export const NotFoundPage = () => (
  <div className="flex min-h-screen items-center justify-center p-6">
    <div className="surface max-w-md p-8 text-center">
      <h1 className="text-4xl font-bold">404</h1>
      <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">This page slipped out of the study plan.</p>
      <Link to="/" className="btn-primary mt-6">
        Back to dashboard
      </Link>
    </div>
  </div>
);
