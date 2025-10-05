import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { v4 as uuidv4 } from "uuid";
import { useFormik } from "formik";
import * as Yup from "yup";
import { JobContext } from "../../context/JobContext";
import { toast } from "react-toastify";
import { Helmet } from "react-helmet";

/**
 * AddJob with Formik + Yup validation
 * - كامل التحقق: required, min/max, numeric salary
 * - يعرض رسائل خطأ أسفل كل حقل
 * - يضيف تاريخ الإضافة تلقائياً عند الإرسال
 * - يعطل زر الإرسال لو الفورم غير صالح
 */

export default function AddJob() {
  const { addJob } = useContext(JobContext); // دوال الكونتكست
  const navigate = useNavigate();

  // Yup schema للتحقق
  const validationSchema = Yup.object({
    title: Yup.string()
      .trim()
      .min(3, "Title must be at least 3 characters")
      .max(100, "Title is too long")
      .required("Job title is required"),
    company: Yup.string()
      .trim()
      .min(2, "Company must be at least 2 characters")
      .max(100, "Company name is too long")
      .required("Company name is required"),
    location: Yup.string()
      .trim()
      .min(2, "Location must be at least 2 characters")
      .max(100, "Location is too long")
      .required("Location is required"),
    salary: Yup.string()
      .trim()
      .matches(/^\d{0,12}$/, "Salary must be numeric (no symbols)")
      .nullable(),
    status: Yup.string()
      .oneOf(["Applied", "Interviewing", "Offer", "Rejected"])
      .required("Status is required"),
    description: Yup.string()
      .trim()
      .max(2000, "Description is too long")
      .nullable(),
  });

  // Formik setup
  const formik = useFormik({
    initialValues: {
      title: "",
      company: "",
      location: "",
      salary: "",
      description: "",
      status: "Applied",
    },
    validationSchema,
    validateOnBlur: true,
    validateOnChange: true,
    onSubmit: (values, { setSubmitting, resetForm }) => {
      // جهز التاريخ بصيغة واضحة
      const now = new Date();
      const formattedDate = now.toLocaleString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });

      // أنشئ ال job الجديد و أضف التاريخ والـ id
      const newJob = {
        id: uuidv4(),
        date: formattedDate,
        ...values,
      };

      addJob(newJob); // ضف للكونتكست
      toast.success("Job added successfully!");

      // reset + navigate بعد ثانيتين (لإظهار التوست)
      setTimeout(() => {
        resetForm();
        setSubmitting(false);
        navigate("/");
      }, 1200);
    },
  });

  // helper لعرض الـ error styling
  const inputBase =
    "w-full p-3 rounded-xl border focus:border-indigo-500 focus:ring-2 focus:ring-indigo-300 transition-all outline-none shadow-sm bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100";
  const errorBorder = "border-red-400";
  const normalBorder = "border-gray-300 dark:border-gray-600";

  return (
    <>
      <Helmet>
        <title>Job Application Tracker - Add New Job </title>
      </Helmet>

      <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900 p-6 transition-colors duration-500">
        <div className="w-full max-w-lg bg-white/90 dark:bg-gray-800/90 backdrop-blur-md shadow-2xl rounded-2xl p-8 transition-colors duration-500">
          {/* العنوان */}
          <h2 className="text-3xl font-extrabold text-gray-800 dark:text-gray-100 mb-6 text-center">
            Add New Job
          </h2>

          {/* الفورم - مربوط بـ Formik */}
          <form onSubmit={formik.handleSubmit} className="space-y-4" noValidate>
            {/* Title */}
            <div>
              <input
                id="title"
                name="title"
                type="text"
                placeholder="Job Title"
                value={formik.values.title}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className={`${inputBase} ${
                  formik.touched.title && formik.errors.title
                    ? errorBorder
                    : normalBorder
                }`}
                aria-describedby="title-error"
                aria-invalid={!!(formik.touched.title && formik.errors.title)}
              />
              {formik.touched.title && formik.errors.title && (
                <p id="title-error" className="mt-1 text-sm text-red-600">
                  {formik.errors.title}
                </p>
              )}
            </div>

            {/* Company */}
            <div>
              <input
                id="company"
                name="company"
                type="text"
                placeholder="Company Name"
                value={formik.values.company}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className={`${inputBase} ${
                  formik.touched.company && formik.errors.company
                    ? errorBorder
                    : normalBorder
                }`}
                aria-describedby="company-error"
                aria-invalid={
                  !!(formik.touched.company && formik.errors.company)
                }
              />
              {formik.touched.company && formik.errors.company && (
                <p id="company-error" className="mt-1 text-sm text-red-600">
                  {formik.errors.company}
                </p>
              )}
            </div>

            {/* Location */}
            <div>
              <input
                id="location"
                name="location"
                type="text"
                placeholder="Location"
                value={formik.values.location}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className={`${inputBase} ${
                  formik.touched.location && formik.errors.location
                    ? errorBorder
                    : normalBorder
                }`}
                aria-describedby="location-error"
                aria-invalid={
                  !!(formik.touched.location && formik.errors.location)
                }
              />
              {formik.touched.location && formik.errors.location && (
                <p id="location-error" className="mt-1 text-sm text-red-600">
                  {formik.errors.location}
                </p>
              )}
            </div>

            {/* Salary (optional) */}
            <div>
              <input
                id="salary"
                name="salary"
                type="text"
                placeholder="Salary (numbers only)"
                value={formik.values.salary}
                onChange={(e) => {
                  // منع الأحرف غير الأرقام (optional UX improvement)
                  const cleaned = e.target.value.replace(/[^\d]/g, "");
                  formik.setFieldValue("salary", cleaned);
                }}
                onBlur={formik.handleBlur}
                className={`${inputBase} ${
                  formik.touched.salary && formik.errors.salary
                    ? errorBorder
                    : normalBorder
                }`}
                aria-describedby="salary-error"
                aria-invalid={!!(formik.touched.salary && formik.errors.salary)}
              />
              {formik.touched.salary && formik.errors.salary && (
                <p id="salary-error" className="mt-1 text-sm text-red-600">
                  {formik.errors.salary}
                </p>
              )}
            </div>

            {/* Status select */}
            <div>
              <select
                id="status"
                name="status"
                value={formik.values.status}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className={`${inputBase} ${normalBorder}`}
                aria-describedby="status-error"
                aria-invalid={!!(formik.touched.status && formik.errors.status)}
              >
                <option value="Applied">Applied</option>
                <option value="Interviewing">Interviewing</option>
                <option value="Offer">Offer</option>
                <option value="Rejected">Rejected</option>
              </select>
              {formik.touched.status && formik.errors.status && (
                <p id="status-error" className="mt-1 text-sm text-red-600">
                  {formik.errors.status}
                </p>
              )}
            </div>

            {/* Description */}
            <div>
              <textarea
                id="description"
                name="description"
                placeholder="Job Description (optional)"
                value={formik.values.description}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                rows="5"
                className={`${inputBase} ${
                  formik.touched.description && formik.errors.description
                    ? errorBorder
                    : normalBorder
                }`}
                aria-describedby="description-error"
                aria-invalid={
                  !!(formik.touched.description && formik.errors.description)
                }
              />
              {formik.touched.description && formik.errors.description && (
                <p id="description-error" className="mt-1 text-sm text-red-600">
                  {formik.errors.description}
                </p>
              )}
            </div>

            {/* Submit button */}
            <div>
              <button
                type="submit"
                className={`w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl shadow-lg transform hover:scale-105 transition-all duration-300 ${
                  (!formik.isValid || formik.isSubmitting) &&
                  "opacity-60 cursor-not-allowed"
                }`}
                disabled={!formik.isValid || formik.isSubmitting}
              >
                {formik.isSubmitting ? "Adding..." : "Add Job"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
