import { Helmet } from "react-helmet";
import { FaExclamationTriangle } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <>
      <Helmet>
        <title> Not Found </title>
      </Helmet>

      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 dark:bg-gray-900 transition-colors duration-500 p-6">
        {/* أيقونة التحذير */}
        <FaExclamationTriangle className="text-6xl text-indigo-600 dark:text-indigo-400 mb-4" />

        {/* الرسالة الأساسية */}
        <h1 className="text-6xl font-extrabold text-indigo-600 dark:text-indigo-400 mb-4">
          404
        </h1>

        {/* النص الأساسي */}
        <p className="text-2xl font-semibold text-gray-800 dark:text-gray-100 mb-2">
          Page Not Found
        </p>

        {/* الوصف */}
        <p className="text-gray-600 dark:text-gray-400 mb-6 text-center max-w-md">
          Sorry, the page you are looking for doesn’t exist or has been moved.
        </p>

        {/* زر العودة للصفحة الرئيسية */}
        <Link
          to="/"
          className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold shadow-lg transform hover:scale-105 transition-all duration-300"
        >
          Back to Home
        </Link>
      </div>
    </>
  );
}
