'use client';
import { useEffect, useState } from 'react';

export default function Dashboard() {
  const [jobs, setJobs] = useState([]);
  useEffect(() => {
    setJobs(JSON.parse(localStorage.getItem('seniorJobs') || '[]').reverse());
  }, []);

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Upcoming Tech Visits</h1>
      {jobs.length === 0 && <p className="text-stone-500">No bookings yet.</p>}
      <div className="space-y-3">
        {jobs.map(j => (
          <div key={j.id} className="bg-white p-4 rounded shadow">
            <strong>{j.seniorName}</strong> — {j.address}<br />
            <span className="text-sm">{j.issue}</span><br />
            Contact: {j.contactName} <a href={`tel:${j.contactPhone}`} className="text-emerald-700">{j.contactPhone}</a>
          </div>
        ))}
      </div>
      <a href="/" className="mt-4 inline-block text-emerald-700">← Book page</a>
    </div>
  );
}
