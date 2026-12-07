
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Dashboard() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStudents() {
      try {
        const response = await fetch("/api/students");
        const result = await response.json();

        if (result.success) {
          setStudents(result.data);
        }
      } catch (error) {
        console.error("Failed to fetch students:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchStudents();
  }, []);

  const totalStudents = students.length;

  const bcaStudents = students.filter(
    (student) => student.course === "BCA"
  ).length;

  const recentStudents = students.slice(0, 5);

  return (
    <main className="min-h-screen bg-[#0b0d12] text-white flex">
      <aside className="hidden md:flex w-64 min-h-screen bg-[#11141c] border-r border-white/10 p-6 flex-col">
        <h1 className="text-2xl font-bold mb-12">
          Student<span className="text-violet-500">Hub.</span>
        </h1>

        <p className="text-xs text-gray-500 uppercase mb-4">
          Main Menu
        </p>

        <nav className="space-y-3">
          <Link href="/" className="block bg-violet-600/20 text-violet-400 px-4 py-3 rounded-xl">
            ◈ Dashboard
          </Link>

          <Link href="/students" className="block text-gray-400 hover:bg-white/5 hover:text-white px-4 py-3 rounded-xl transition">
            ▣ Students
          </Link>

          <Link href="/students/new" className="block text-gray-400 hover:bg-white/5 hover:text-white px-4 py-3 rounded-xl transition">
            + Add Student
          </Link>
        </nav>

        <div className="mt-auto text-xs text-gray-600">
          Student Management System
          <p className="mt-1">Version 1.0</p>
        </div>
      </aside>

      <section className="flex-1 p-6 md:p-10">
        <header className="flex flex-wrap justify-between items-center gap-4 mb-10">
          <div>
            <p className="text-gray-500 text-sm mb-2">Overview</p>
            <h2 className="text-3xl font-bold">Dashboard</h2>
            <p className="text-gray-500 mt-2">
              Welcome to your student management system.
            </p>
          </div>

          <Link
            href="/students/new"
            className="bg-violet-600 hover:bg-violet-500 px-5 py-3 rounded-xl font-medium transition"
          >
            + Add Student
          </Link>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 mb-10">
          <div className="bg-[#151923] border border-white/10 p-6 rounded-2xl">
            <p className="text-gray-400 text-sm">Total Students</p>
            <h3 className="text-4xl font-bold mt-4">
              {loading ? "..." : totalStudents}
            </h3>
            <p className="text-violet-400 text-sm mt-3">
              All registered students
            </p>
          </div>

          <div className="bg-[#151923] border border-white/10 p-6 rounded-2xl">
            <p className="text-gray-400 text-sm">BCA Students</p>
            <h3 className="text-4xl font-bold mt-4">
              {loading ? "..." : bcaStudents}
            </h3>
            <p className="text-blue-400 text-sm mt-3">
              Students enrolled in BCA
            </p>
          </div>

          <div className="bg-[#151923] border border-white/10 p-6 rounded-2xl sm:col-span-2 xl:col-span-1">
            <p className="text-gray-400 text-sm">Other Courses</p>
            <h3 className="text-4xl font-bold mt-4">
              {loading ? "..." : totalStudents - bcaStudents}
            </h3>
            <p className="text-emerald-400 text-sm mt-3">
              Students in other courses
            </p>
          </div>
        </div>

        <div className="bg-[#151923] border border-white/10 rounded-2xl overflow-hidden">
          <div className="flex flex-wrap justify-between items-center gap-3 p-6 border-b border-white/10">
            <div>
              <h3 className="text-xl font-semibold">Recent Students</h3>
              <p className="text-gray-500 text-sm mt-1">
                Recently registered students
              </p>
            </div>

            <Link href="/students" className="text-violet-400 hover:text-violet-300 text-sm">
              View All →
            </Link>
          </div>

          {loading ? (
            <p className="p-8 text-center text-gray-400">
              Loading students...
            </p>
          ) : students.length === 0 ? (
            <div className="p-12 text-center">
              <p className="text-gray-400 mb-4">
                No students registered yet.
              </p>
              <Link
                href="/students/new"
                className="inline-block bg-violet-600 hover:bg-violet-500 px-5 py-3 rounded-xl text-sm transition"
              >
                Add Your First Student
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="text-gray-500 text-sm bg-white/[0.02]">
                  <tr>
                    <th className="p-5">Name</th>
                    <th className="p-5">Roll Number</th>
                    <th className="p-5">Course</th>
                    <th className="p-5">Semester</th>
                  </tr>
                </thead>

                <tbody>
                  {recentStudents.map((student) => (
                    <tr
                      key={student._id}
                      className="border-t border-white/5 hover:bg-white/[0.03] transition"
                    >
                      <td className="p-5 font-medium">{student.name}</td>
                      <td className="p-5 text-gray-400">{student.rollNumber}</td>
                      <td className="p-5">
                        <span className="bg-violet-500/10 text-violet-400 px-3 py-1 rounded-full text-xs">
                          {student.course}
                        </span>
                      </td>
                      <td className="p-5 text-gray-400">{student.semester}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <footer className="text-center text-gray-600 text-xs mt-10">
          © 2026 StudentHub. All rights reserved.
        </footer>
      </section>
    </main>
  );
}
