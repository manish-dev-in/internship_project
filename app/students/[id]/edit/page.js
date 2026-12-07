
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";

export default function EditStudentPage() {
  const { id } = useParams();
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: "",
    rollNumber: "",
    email: "",
    phone: "",
    course: "BCA",
    semester: "1",
    gender: "Male",
    address: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchStudent() {
      try {
        const response = await fetch(`/api/students/${id}`);
        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || "Failed to fetch student");
        }

        const student = result.data;

        setFormData({
          name: student.name || "",
          rollNumber: student.rollNumber || "",
          email: student.email || "",
          phone: student.phone || "",
          course: student.course || "BCA",
          semester: String(student.semester || 1),
          gender: student.gender || "Male",
          address: student.address || "",
        });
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

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    setSaving(true);
    setError("");

    try {
      const response = await fetch(`/api/students/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          semester: Number(formData.semester),
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to update student");
      }

      router.push(`/students/${id}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  const inputClass =
    "w-full bg-[#0b0d12] border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-violet-500 transition";

  const labelClass = "block text-sm text-gray-400 mb-2";

  if (loading) {
    return (
      <main className="min-h-screen bg-[#0b0d12] text-white flex items-center justify-center">
        <p className="text-gray-400">Loading student details...</p>
      </main>
    );
  }

  if (error && !formData.name) {
    return (
      <main className="min-h-screen bg-[#0b0d12] text-white p-10">
        <p className="text-red-400">{error}</p>
        <Link href="/students" className="text-violet-400 mt-4 inline-block">
          Back to Students
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#0b0d12] text-white p-6 md:p-10">
      <div className="max-w-3xl mx-auto">

        <Link
          href={`/students/${id}`}
          className="text-violet-400 text-sm hover:text-violet-300"
        >
          ← Back to Student Details
        </Link>

        <div className="mt-6 mb-8">
          <h1 className="text-3xl font-bold">Edit Student</h1>
          <p className="text-gray-500 mt-2">
            Update the student's information.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-[#151923] border border-white/10 rounded-2xl p-6 md:p-8 space-y-6"
        >

          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-xl text-sm">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            <div>
              <label className={labelClass}>Full Name *</label>
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={inputClass}
                required
              />
            </div>

            <div>
              <label className={labelClass}>Roll Number *</label>
              <input
                name="rollNumber"
                value={formData.rollNumber}
                onChange={handleChange}
                className={inputClass}
                required
              />
            </div>

            <div>
              <label className={labelClass}>Email Address *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={inputClass}
                required
              />
            </div>

            <div>
              <label className={labelClass}>Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                pattern="[6-9][0-9]{9}"
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Course *</label>
              <select
                name="course"
                value={formData.course}
                onChange={handleChange}
                className={inputClass}
                required
              >
                <option value="BCA">BCA</option>
                <option value="BSc">BSc</option>
                <option value="BTech">BTech</option>
                <option value="MCA">MCA</option>
              </select>
            </div>

            <div>
              <label className={labelClass}>Semester *</label>
              <select
                name="semester"
                value={formData.semester}
                onChange={handleChange}
                className={inputClass}
                required
              >
                {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
                  <option key={sem} value={sem}>
                    Semester {sem}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className={labelClass}>Gender *</label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                className={inputClass}
                required
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className={labelClass}>Address</label>
              <input
                name="address"
                value={formData.address}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-white/10">

            <button
              type="submit"
              disabled={saving}
              className="bg-violet-600 hover:bg-violet-500 disabled:opacity-50 px-6 py-3 rounded-xl font-medium transition"
            >
              {saving ? "Updating..." : "Update Student"}
            </button>

            <Link
              href={`/students/${id}`}
              className="text-center bg-white/5 hover:bg-white/10 px-6 py-3 rounded-xl transition"
            >
              Cancel
            </Link>

          </div>

        </form>
      </div>
    </main>
  );
}
