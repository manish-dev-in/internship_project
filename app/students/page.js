
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function StudentsPage() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [course, setCourse] = useState("All");
  const [semester, setSemester] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const studentsPerPage = 10;

  async function fetchStudents() {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("/api/students");
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to fetch students");
      }

      setStudents(result.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchStudents();
  }, []);

  async function deleteStudent(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmed) return;

    try {
      const response = await fetch(`/api/students/${id}`, {
        method: "DELETE",
        cache: "no-store",
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to delete student");
      }

      setStudents((previousStudents) =>
        previousStudents.filter((student) => student._id !== id)
      );
    } catch (err) {
      alert(err.message);
    }
  }

  const filteredStudents = students.filter((student) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      student.name.toLowerCase().includes(searchText) ||
      student.rollNumber.toLowerCase().includes(searchText) ||
      student.email.toLowerCase().includes(searchText);

    const matchesCourse =
      course === "All" || student.course === course;

    const matchesSemester =
      semester === "All" ||
      student.semester === Number(semester);

    return matchesSearch && matchesCourse && matchesSemester;
  });

  const totalPages = Math.ceil(
    filteredStudents.length / studentsPerPage
  );

  const startIndex = (currentPage - 1) * studentsPerPage;

  const currentStudents = filteredStudents.slice(
    startIndex,
    startIndex + studentsPerPage
  );

  return (
    <main className="min-h-screen bg-[#0b0d12] text-white p-6 md:p-10">
      <div className="max-w-7xl mx-auto">

        <header className="flex flex-wrap justify-between items-center gap-4 mb-10">
          <div>
            <Link href="/" className="text-violet-400 text-sm">
              ← Back to Dashboard
            </Link>

            <h1 className="text-3xl font-bold mt-3">
              Students
            </h1>

            <p className="text-gray-500 mt-2">
              Manage all registered students.
            </p>
          </div>

          <Link
            href="/students/new"
            className="bg-violet-600 hover:bg-violet-500 px-5 py-3 rounded-xl transition"
          >
            + Add Student
          </Link>
        </header>

        {/* Search and Filters */}
        <section className="bg-[#151923] border border-white/10 rounded-2xl p-5 mb-6">
          <div className="flex flex-col sm:flex-row gap-4">

            <input
              type="text"
              placeholder="Search by name, roll number or email..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              className="flex-1 bg-[#0b0d12] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-violet-500"
            />

            {/* Course Filter */}
            <select
              value={course}
              onChange={(e) => {
                setCourse(e.target.value);
                setCurrentPage(1);
              }}
              className="bg-[#0b0d12] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-violet-500"
            >
              <option value="All">All Courses</option>
              <option value="BCA">BCA</option>
              <option value="BSc">BSc</option>
              <option value="BTech">BTech</option>
              <option value="MCA">MCA</option>
            </select>

            {/* Semester Filter */}
            <select
              value={semester}
              onChange={(e) => {
                setSemester(e.target.value);
                setCurrentPage(1);
              }}
              className="bg-[#0b0d12] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-violet-500"
            >
              <option value="All">All Semesters</option>

              {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
                <option key={sem} value={sem}>
                  Semester {sem}
                </option>
              ))}
            </select>

          </div>
        </section>

        {/* Students Table */}
        <section className="bg-[#151923] border border-white/10 rounded-2xl overflow-hidden">

          <div className="p-6 border-b border-white/10">
            <h2 className="text-lg font-semibold">
              All Students ({filteredStudents.length})
            </h2>
          </div>

          {loading ? (
            <p className="p-10 text-center text-gray-400">
              Loading students...
            </p>
          ) : error ? (
            <div className="p-10 text-center">
              <p className="text-red-400 mb-4">{error}</p>

              <button
                onClick={fetchStudents}
                className="bg-violet-600 px-5 py-2 rounded-lg"
              >
                Try Again
              </button>
            </div>
          ) : filteredStudents.length === 0 ? (
            <div className="p-10 text-center">
              <p className="text-gray-400">
                {students.length === 0
                  ? "No students registered yet."
                  : "No students match your search or filters."}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left">

                <thead className="bg-white/[0.03] text-gray-500 text-sm">
                  <tr>
                    <th className="p-5">Name</th>
                    <th className="p-5">Roll Number</th>
                    <th className="p-5">Email</th>
                    <th className="p-5">Course</th>
                    <th className="p-5">Semester</th>
                    <th className="p-5">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {currentStudents.map((student) => (
                    <tr
                      key={student._id}
                      className="border-t border-white/5 hover:bg-white/[0.03]"
                    >
                      <td className="p-5 font-medium">
                        {student.name}
                      </td>

                      <td className="p-5 text-gray-400">
                        {student.rollNumber}
                      </td>

                      <td className="p-5 text-gray-400">
                        {student.email}
                      </td>

                      <td className="p-5">
                        <span className="bg-violet-500/10 text-violet-400 px-3 py-1 rounded-full text-xs">
                          {student.course || "N/A"}
                        </span>
                      </td>

                      <td className="p-5 text-gray-400">
                        {student.semester || "N/A"}
                      </td>

                      <td className="p-5">
                        <div className="flex gap-3 text-sm whitespace-nowrap">

                          <Link
                            href={`/students/${student._id}`}
                            className="text-blue-400 hover:text-blue-300"
                          >
                            View
                          </Link>

                          <Link
                            href={`/students/${student._id}/edit`}
                            className="text-violet-400 hover:text-violet-300"
                          >
                            Edit
                          </Link>

                          <button
                            onClick={() => deleteStudent(student._id)}
                            className="text-red-400 hover:text-red-300"
                          >
                            Delete
                          </button>

                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>

              </table>
            </div>
          )}

          {/* Pagination */}
          {!loading && !error && totalPages > 1 && (
            <div className="flex justify-center items-center gap-4 p-5 border-t border-white/10">

              <button
                onClick={() => setCurrentPage((page) => page - 1)}
                disabled={currentPage === 1}
                className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 disabled:opacity-30"
              >
                Previous
              </button>

              <span className="text-gray-400 text-sm">
                Page {currentPage} of {totalPages}
              </span>

              <button
                onClick={() => setCurrentPage((page) => page + 1)}
                disabled={currentPage === totalPages}
                className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 disabled:opacity-30"
              >
                Next
              </button>

            </div>
          )}

        </section>

        <footer className="text-center text-gray-600 text-xs mt-10">
          © 2026 StudentHub. All rights reserved.
        </footer>

      </div>
    </main>
  );
}
