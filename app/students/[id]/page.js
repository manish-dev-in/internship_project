
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function StudentDetailsPage() {
  const { id } = useParams();

  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchStudent() {
      try {
        const response = await fetch(`/api/students/${id}`);
        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || "Failed to fetch student");
        }

        setStudent(result.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    if (id) {
      fetchStudent();
    }
  }, [id]);

  const details = [
    { label: "Full Name", value: student?.name },
    { label: "Roll Number", value: student?.rollNumber },
    { label: "Email Address", value: student?.email },
    { label: "Phone Number", value: student?.phone },
    { label: "Course", value: student?.course },
    { label: "Semester", value: student?.semester },
    { label: "Gender", value: student?.gender },
    { label: "Address", value: student?.address },
  ];

  return (
    <main className="min-h-screen bg-[#0b0d12] text-white p-6 md:p-10">
      <div className="max-w-4xl mx-auto">

        <Link
          href="/students"
          className="text-violet-400 text-sm hover:text-violet-300"
        >
          ← Back to Students
        </Link>

        <div className="mt-6 mb-8">
          <h1 className="text-3xl font-bold">Student Details</h1>
          <p className="text-gray-500 mt-2">
            Complete information about the student.
          </p>
        </div>

        {loading ? (
          <div className="bg-[#151923] border border-white/10 rounded-2xl p-10 text-center text-gray-400">
            Loading student details...
          </div>
        ) : error ? (
          <div className="bg-[#151923] border border-white/10 rounded-2xl p-10 text-center">
            <p className="text-red-400">{error}</p>
            <Link
              href="/students"
              className="inline-block mt-5 text-violet-400"
            >
              Go Back
            </Link>
          </div>
        ) : student ? (
          <div className="bg-[#151923] border border-white/10 rounded-2xl p-6 md:p-8">

            <div className="flex flex-wrap justify-between items-center gap-4 mb-8 pb-6 border-b border-white/10">
              <div>
                <h2 className="text-2xl font-semibold">
                  {student.name}
                </h2>
                <p className="text-gray-500 mt-2">
                  {student.rollNumber}
                </p>
              </div>

              <Link
                href={`/students/${id}/edit`}
                className="bg-violet-600 hover:bg-violet-500 px-5 py-3 rounded-xl transition"
              >
                Edit Student
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {details.map((item) => (
                <div
                  key={item.label}
                  className="bg-[#0b0d12] border border-white/5 rounded-xl p-5"
                >
                  <p className="text-sm text-gray-500 mb-2">
                    {item.label}
                  </p>

                  <p className="font-medium break-words">
                    {item.value || "Not provided"}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500 mb-2">
                  Created At
                </p>
                <p className="text-gray-300 text-sm">
                  {student.createdAt
                    ? new Date(student.createdAt).toLocaleString()
                    : "N/A"}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500 mb-2">
                  Last Updated
                </p>
                <p className="text-gray-300 text-sm">
                  {student.updatedAt
                    ? new Date(student.updatedAt).toLocaleString()
                    : "N/A"}
                </p>
              </div>
            </div>

          </div>
        ) : null}

      </div>
    </main>
  );
}
