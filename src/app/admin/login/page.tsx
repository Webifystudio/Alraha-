
import { MatrixLoginButton } from '@/components/matrix-login-button';

export default function AdminLoginPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-950">
      <div className="w-full max-w-md p-8 space-y-8 bg-white rounded-xl shadow-md dark:bg-gray-900">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Admin Panel</h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">Please login to continue</p>
        </div>
        <MatrixLoginButton />
      </div>
    </div>
  );
}
