import { AlertCircle } from 'lucide-react';

interface ErrorMessageProps {
  message: string;
}

export function ErrorMessage({ message }: ErrorMessageProps) {
  return (
    <div className="max-w-2xl mx-auto mt-8">
      <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-2xl p-6 flex items-start gap-4">
        <AlertCircle className="text-red-500 dark:text-red-400 flex-shrink-0 mt-1" size={24} />
        <div>
          <h3 className="text-lg font-semibold text-red-900 dark:text-red-100 mb-1">
            Something went wrong
          </h3>
          <p className="text-red-700 dark:text-red-300">
            {message}
          </p>
        </div>
      </div>
    </div>
  );
}
