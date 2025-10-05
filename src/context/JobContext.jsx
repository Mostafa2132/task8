import { createContext, useEffect, useState } from "react";

// 1️⃣ إنشاء Context خاص بالوظائف (Jobs)
export const JobContext = createContext();

export default function JobProvider({ children }) {
  // 2️⃣ الحالة الأساسية: تخزين الوظائف في الـ state
  // عند أول تشغيل، لو فيه بيانات متخزنة في localStorage هنرجعها
  const [jobs, setJobs] = useState(() => {
    const savedJobs = localStorage.getItem("jobs");
    return savedJobs ? JSON.parse(savedJobs) : [];
  });

  // 3️⃣ أي تغيير في الوظائف هيتخزن تلقائيًا في localStorage
  useEffect(() => {
    localStorage.setItem("jobs", JSON.stringify(jobs));
  }, [jobs]);

  // 🔹 إضافة وظيفة جديدة
  const addJob = (job) => setJobs([...jobs, job]);

  // 🔹 تعديل وظيفة موجودة
  const updateJob = (updatedJob) =>
    setJobs(jobs.map((j) => (j.id === updatedJob.id ? updatedJob : j)));

  // 🔹 حذف وظيفة بالـ id
  const deleteJob = (id) => setJobs(jobs.filter((j) => j.id !== id));

  // 4️⃣ تصدير الوظائف كملف JSON للتحميل
  const exportJobs = () => {
    const dataStr = JSON.stringify(jobs, null, 2); // تحويل الوظائف لنص منسق
    const blob = new Blob([dataStr], { type: "application/json" }); // إنشاء ملف
    const url = URL.createObjectURL(blob); // عمل لينك مؤقت للملف
    const a = document.createElement("a"); // إنشاء عنصر رابط
    a.href = url;
    a.download = "jobs.json"; // اسم الملف اللي هيتحمل
    a.click(); // تنفيذ التحميل
  };

  // 5️⃣ استيراد الوظائف من ملف JSON
  const importJobs = (file) => {
    const reader = new FileReader();
    reader.onload = (e) => setJobs(JSON.parse(e.target.result)); // بعد ما يقرا الملف نحوله لـ jobs
    reader.readAsText(file); // قراءة الملف كـ نص
  };

  // 6️⃣ مشاركة القيم والوظائف مع باقي أجزاء التطبيق
  return (
    <JobContext.Provider
      value={{ jobs, addJob, updateJob, deleteJob, exportJobs, importJobs }}
    >
      {children}
    </JobContext.Provider>
  );
}
