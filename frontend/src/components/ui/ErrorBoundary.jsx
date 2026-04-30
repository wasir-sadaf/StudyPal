import { ErrorBoundary as ReactErrorBoundary } from "react-error-boundary";

const Fallback = () => (
  <div className="flex min-h-screen items-center justify-center p-6">
    <div className="surface max-w-md p-8 text-center">
      <h1 className="text-2xl font-bold">Something broke</h1>
      <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
        StudyPal hit an unexpected client error. Refresh the page to try again.
      </p>
    </div>
  </div>
);

export const ErrorBoundary = ({ children }) => <ReactErrorBoundary FallbackComponent={Fallback}>{children}</ReactErrorBoundary>;
