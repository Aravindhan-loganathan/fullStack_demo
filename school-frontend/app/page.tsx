'use client';

import { useEffect, useState } from 'react';

type Student = {
  admission_id?: number;
  student_name: string;
  date_of_birth: string;
  gender: string;
  phone_number: string;
};

export default function Home() {
  const [studentName, setStudentName] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('2005-01-01');
  const [gender, setGender] = useState('Male');
  const [phoneNumber, setPhoneNumber] = useState('9999999999');
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const backendUrl = 'http://localhost:3001/admissions';

  const loadStudents = async () => {
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const response = await fetch(backendUrl);
      if (!response.ok) {
        throw new Error(`Failed to load students: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      setStudents(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  };

  const addStudent = async () => {
    if (!studentName.trim()) {
      setError('Student name is required.');
      setSuccess(null);
      return;
    }

    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const response = await fetch(backendUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          student_name: studentName,
          date_of_birth: dateOfBirth,
          gender,
          phone_number: phoneNumber,
        }),
      });

      if (!response.ok) {
        throw new Error(`Failed to add student: ${response.status} ${response.statusText}`);
      }

      setSuccess('Student added successfully.');
      setStudentName('');
      setDateOfBirth('2005-01-01');
      setGender('Male');
      setPhoneNumber('9999999999');
      await loadStudents();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStudents();
  }, []);

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <header className="mb-10 rounded-[2rem] border border-slate-800 bg-slate-900/80 p-8 shadow-2xl shadow-slate-950/40 backdrop-blur-xl sm:p-10">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex rounded-full bg-cyan-500/15 px-3 py-1 text-sm font-semibold uppercase tracking-[0.24em] text-cyan-300">
                Admission portal
              </span>
              <h1 className="mt-6 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                Smooth school admissions, every day.
              </h1>
              <p className="mt-4 max-w-xl text-slate-300 sm:text-lg">
                Add new students, review current admissions, and keep the entire process organized with a modern, responsive dashboard.
              </p>
            </div>

            <div className="grid gap-4 rounded-[1.75rem] border border-slate-800 bg-slate-950/90 p-6 text-center shadow-xl shadow-slate-950/30">
              <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Students admitted</p>
              <p className="text-4xl font-semibold text-white">{students.length}</p>
              <button
                type="button"
                onClick={loadStudents}
                disabled={loading}
                className="rounded-full bg-cyan-500 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? 'Refreshing...' : 'Refresh list'}
              </button>
            </div>
          </div>
        </header>

        <div className="grid gap-8 lg:grid-cols-[400px_1fr]">
          <section className="rounded-[2rem] border border-slate-800 bg-slate-900/80 p-8 shadow-2xl shadow-slate-950/30 backdrop-blur-xl">
            <div className="mb-6 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">New applicant</p>
                <h2 className="mt-3 text-2xl font-semibold text-white">Add student details</h2>
              </div>
            </div>

            {error ? (
              <div className="rounded-3xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-100">
                {error}
              </div>
            ) : success ? (
              <div className="rounded-3xl border border-emerald-500/20 bg-emerald-500/10 p-4 text-sm text-emerald-100">
                {success}
              </div>
            ) : null}

            <form className="mt-6 space-y-5" onSubmit={(event) => {
              event.preventDefault();
              addStudent();
            }}>
              <label className="block text-sm font-medium text-slate-200">
                Name
                <input
                  type="text"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder="Student name"
                  className="mt-3 w-full rounded-3xl border border-slate-800 bg-slate-950/90 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
                />
              </label>

              <label className="block text-sm font-medium text-slate-200">
                Date of birth
                <input
                  type="date"
                  value={dateOfBirth}
                  onChange={(e) => setDateOfBirth(e.target.value)}
                  className="mt-3 w-full rounded-3xl border border-slate-800 bg-slate-950/90 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
                />
              </label>

              <label className="block text-sm font-medium text-slate-200">
                Gender
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                  className="mt-3 w-full rounded-3xl border border-slate-800 bg-slate-950/90 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </label>

              <label className="block text-sm font-medium text-slate-200">
                Phone number
                <input
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="9999999999"
                  className="mt-3 w-full rounded-3xl border border-slate-800 bg-slate-950/90 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
                />
              </label>

              <button
                type="submit"
                disabled={loading}
                className="inline-flex w-full items-center justify-center rounded-full bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? 'Saving...' : 'Add student'}
              </button>
            </form>
          </section>

          <section className="rounded-[2rem] border border-slate-800 bg-slate-900/80 p-8 shadow-2xl shadow-slate-950/30 backdrop-blur-xl">
            <div className="mb-6 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">Admissions</p>
                <h2 className="mt-3 text-2xl font-semibold text-white">Student records</h2>
              </div>
              <button
                type="button"
                onClick={loadStudents}
                disabled={loading}
                className="rounded-full bg-slate-800 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? 'Loading...' : 'Reload'}
              </button>
            </div>

            <div className="overflow-x-auto rounded-[1.75rem] border border-slate-800 bg-slate-950/70">
              <table className="min-w-full divide-y divide-slate-800 text-left text-sm text-slate-200">
                <thead className="bg-slate-900/90 text-slate-400">
                  <tr>
                    <th className="px-4 py-4 font-medium">Name</th>
                    <th className="px-4 py-4 font-medium">DOB</th>
                    <th className="px-4 py-4 font-medium">Gender</th>
                    <th className="px-4 py-4 font-medium">Phone</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {students.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="px-4 py-8 text-center text-slate-400">
                        No students found.
                      </td>
                    </tr>
                  ) : (
                    students.map((student, index) => (
                      <tr key={`${student.student_name}-${index}`} className="transition hover:bg-slate-900/80">
                        <td className="px-4 py-4">{student.student_name}</td>
                        <td className="px-4 py-4">{student.date_of_birth}</td>
                        <td className="px-4 py-4">{student.gender}</td>
                        <td className="px-4 py-4">{student.phone_number}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
