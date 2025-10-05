import { useContext, useState } from "react";
import { JobContext } from "../../context/JobContext";
import { Link } from "react-router-dom";
import { FaClock, FaBuilding, FaBriefcase } from "react-icons/fa";
import { Helmet } from "react-helmet";

export default function Dashboard() {
  // 🟢 استدعاء الوظائف والعمليات من الـ Context
  const { jobs, exportJobs, importJobs } = useContext(JobContext);

  // 🟢 حالة للتحكم بالفلترة (افتراضي = All)
  const [filter, setFilter] = useState("All");

  // 🟢 تحديد لون لكل حالة وظيفة (Applied, Interviewing, Offer, Rejected)
  const getStatusColor = (status) => {
    switch (status) {
      case "Applied":
        return "bg-yellow-200 text-yellow-800 dark:bg-yellow-700 dark:text-yellow-100";
      case "Interviewing":
        return "bg-blue-200 text-blue-800 dark:bg-blue-700 dark:text-blue-100";
      case "Offer":
        return "bg-green-200 text-green-800 dark:bg-green-700 dark:text-green-100";
      case "Rejected":
        return "bg-red-200 text-red-800 dark:bg-red-700 dark:text-red-100";
      default:
        return "bg-gray-200 text-gray-800 dark:bg-gray-700 dark:text-gray-100";
    }
  };

  // 🟢 فلترة الوظائف بناءً على الحالة
  const filteredJobs = jobs.filter((job) =>
    filter === "All" ? true : job.status === filter
  );

  return (
    <>
      <Helmet>
        <title>Job Application Tracker </title>
      </Helmet>
      <div className="min-h-screen p-6 mx-auto bg-gray-100 dark:bg-gray-900 transition-colors duration-500">
        {/* ===== عنوان الصفحة ===== */}
        <h2 className="text-3xl md:text-4xl font-bold mb-8 text-gray-800 dark:text-gray-100 text-center">
          Job Applications Dashboard
        </h2>

        {/* ===== أزرار التحكم (فلترة + Export/Import) ===== */}
        <div className="flex flex-col md:flex-row items-center justify-between mb-8 gap-4">
          {/* 🟡 أزرار الفلترة */}
          <div className="flex gap-2 flex-wrap">
            {["All", "Applied", "Interviewing", "Offer", "Rejected"].map(
              (status) => (
                <button
                  key={status}
                  onClick={() => setFilter(status)}
                  className={`px-4 py-2 rounded-lg font-semibold transition-all duration-300 ${
                    filter === status
                      ? "bg-indigo-600 text-white shadow-lg"
                      : "bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 border border-gray-300 dark:border-gray-600 hover:bg-indigo-500 hover:text-white"
                  }`}
                >
                  {status}
                </button>
              )
            )}
          </div>

          {/* 🟢 أزرار التصدير والاستيراد */}
          <div className="flex gap-4 mt-2 md:mt-0">
            {/* Export Button */}
            <button
              onClick={exportJobs}
              className="bg-gradient-to-r from-green-400 to-green-600 dark:from-green-600 dark:to-green-800 hover:from-green-500 hover:to-green-700 dark:hover:from-green-700 dark:hover:to-green-900 text-white px-6 py-3 rounded-xl font-semibold shadow-lg transition-all duration-300"
            >
              Export JSON
            </button>

            {/* Import Button */}
            <label className="bg-gradient-to-r from-blue-400 to-blue-600 dark:from-blue-600 dark:to-blue-800 hover:from-blue-500 hover:to-blue-700 dark:hover:from-blue-700 dark:hover:to-blue-900 text-white px-6 py-3 rounded-xl font-semibold shadow-lg cursor-pointer transition-all duration-300">
              Import JSON
              <input
                type="file"
                accept=".json"
                onChange={(e) => importJobs(e.target.files[0])}
                className="hidden"
              />
            </label>
          </div>
        </div>

        {/* ===== قائمة الوظائف ===== */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredJobs.map((job) => (
            <Link
              key={job.id}
              to={`/job/${job.id}`} // 🟢 لينك لصفحة تفاصيل الوظيفة
              className="group relative p-6 rounded-3xl shadow-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:shadow-2xl hover:scale-105 transform transition-all duration-300"
            >
              {/* ===== هيدر الكارد ===== */}
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
                  <FaBuilding className="text-gray-500 dark:text-gray-400" />{" "}
                  {job.company}
                </h3>
                <span
                  className={`px-4 py-1 rounded-full text-sm font-semibold ${getStatusColor(
                    job.status
                  )}`}
                >
                  {job.status}
                </span>
              </div>

              {/* ===== عنوان الوظيفة ===== */}
              <p className="text-gray-700 dark:text-gray-300 font-medium flex items-center gap-2 mb-2">
                <FaBriefcase className="text-gray-500 dark:text-gray-400" />{" "}
                {job.title}
              </p>

              {/* ===== تاريخ التقديم ===== */}
              <p className="flex items-center gap-2 text-gray-600 dark:text-gray-400 text-sm mb-2">
                <FaClock className="text-gray-500 dark:text-gray-400" />{" "}
                Applied: {job.date}
              </p>
            </Link>
          ))}
        </div>

        {/* ===== حالة فارغة (Empty State) ===== */}
        {filteredJobs.length === 0 && (
          <p className="mt-16 text-center text-gray-500 dark:text-gray-400 text-lg">
            No job applications found for &quot;{filter}&quot; status.
          </p>
        )}
      </div>
    </>
  );
}
