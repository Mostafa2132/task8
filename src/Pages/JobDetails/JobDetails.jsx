import { useContext } from "react";
import { useParams } from "react-router-dom";
import { JobContext } from "../../context/JobContext";
import {
  FaBuilding,
  FaBriefcase,
  FaMapMarkerAlt,
  FaDollarSign,
  FaClock,
} from "react-icons/fa";
import { Helmet } from "react-helmet";

export default function JobDetails() {
  const { id } = useParams(); // 🟢 جلب ID من الـ URL
  const { jobs } = useContext(JobContext); // 🟢 الوصول للوظائف من الـ Context

  // 🟢 البحث عن الوظيفة المطلوبة
  const job = jobs.find((job) => job.id === id);

  // 🟢 ألوان الحالات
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

  // 🟢 لو مفيش وظيفة بالـ ID دا
  if (!job) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500 dark:text-gray-400 text-xl">
        Job not found
      </div>
    );
  }

  return (
<>
     <Helmet>
        <title>Job Application Tracker | {job.title} </title>
      </Helmet>
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 p-6 transition-colors duration-500">
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* ===== Left Panel: معلومات أساسية ===== */}
        <div className="bg-white dark:bg-gray-800 shadow-2xl rounded-2xl p-8 transition-colors duration-500 flex flex-col gap-6">
          {/* 🟢 العنوان + الحالة */}
          <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 flex items-center gap-3">
            <FaBriefcase className="text-gray-500 dark:text-gray-400" />{" "}
            {job.title}
          </h2>
          <span
            className={`px-4 py-1 w-fit rounded-full font-semibold text-sm ${getStatusColor(
              job.status
            )}`}
          >
            {job.status}
          </span>

          {/* 🟢 تفاصيل مختصرة (شركة - مكان - راتب - تاريخ) */}
          <div className="grid grid-cols-1 gap-4 mt-4">
            <div className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-gray-700 rounded-xl shadow-sm">
              <FaBuilding className="text-gray-500 dark:text-gray-400 text-xl" />
              <span className="text-gray-800 dark:text-gray-100 font-medium">
                {job.company}
              </span>
            </div>
            <div className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-gray-700 rounded-xl shadow-sm">
              <FaMapMarkerAlt className="text-gray-500 dark:text-gray-400 text-xl" />
              <span className="text-gray-800 dark:text-gray-100 font-medium">
                {job.location}
              </span>
            </div>
            {job.salary && (
              <div className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-gray-700 rounded-xl shadow-sm">
                <FaDollarSign className="text-gray-500 dark:text-gray-400 text-xl" />
                <span className="text-gray-800 dark:text-gray-100 font-medium">
                  {job.salary}
                </span>
              </div>
            )}
            {job.date && (
              <div className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-gray-700 rounded-xl shadow-sm">
                <FaClock className="text-gray-500 dark:text-gray-400 text-xl" />
                <span className="text-gray-800 dark:text-gray-100 font-medium">
                  Applied: {job.date}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* ===== Right Panel: وصف الوظيفة + ملاحظات ===== */}
        <div className="bg-white dark:bg-gray-800 shadow-2xl rounded-2xl p-8 transition-colors duration-500 flex flex-col gap-6">
          {job.description && (
            <div>
              <h3 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
                Job Description
              </h3>
              <p className="text-gray-700 dark:text-gray-300 whitespace-pre-line">
                {job.description}
              </p>
            </div>
          )}
          {job.notes && (
            <div>
              <h3 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
                Notes
              </h3>
              <p className="text-gray-700 dark:text-gray-300 whitespace-pre-line">
                {job.notes}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
</>
  );
}
