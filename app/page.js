'use client';
import { useState } from 'react';

export default function Home() {
  const [form, setForm] = useState({ seniorName: '', address: '', issue: '', day: '', contactName: '', contactPhone: '' });
  const [done, setDone] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    const jobs = JSON.parse(localStorage.getItem('seniorJobs') || '[]');
    jobs.push({ ...form, id: Date.now() });
    localStorage.setItem('seniorJobs', JSON.stringify(jobs));
    setDone(true);
  };

  if (done) return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="bg-white p-8 rounded-xl shadow max-w-md text-center">
        <h2 className="text-2xl font-bold text-emerald-700">You're Booked</h2>
        <p className="mt-2 text-stone-600">We'll call the contact number to confirm a time.</p>
        <a href="/dashboard" className="mt-4 inline-block text-emerald-700 underline">Tech view →</a>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen">
      <header className="bg-emerald-800 text-white py-8 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl font-bold">Home Tech Help for Seniors</h1>
          <p className="mt-2 text-emerald-100">Patient visits. No jargon. Fixed right the first time.</p>
        </div>
      </header>

      <main className="max-w-3xl mx-auto p-6">
        <div className="bg-white rounded-xl shadow p-6 mb-8">
          <h2 className="text-xl font-semibold mb-2">Common Requests</h2>
          <ul className="text-stone-700 space-y-1">
            <li>• Set up new phone or tablet</li>
            <li>• Connect smart TV and streaming</li>
            <li>• Fix WiFi dead zones</li>
            <li>• Install security cameras or doorbell</li>
            <li>• Teach how to video call family</li>
          </ul>
        </div>

        <form onSubmit={submit} className="bg-white rounded-xl shadow p-6 space-y-4">
          <h3 className="font-semibold text-lg">Book a Visit</h3>
          <input required placeholder="Senior's name" className="w-full border p-3 rounded" value={form.seniorName} onChange={e => setForm({...form, seniorName: e.target.value})} />
          <input required placeholder="Home address" className="w-full border p-3 rounded" value={form.address} onChange={e => setForm({...form, address: e.target.value})} />
          <textarea required placeholder="What do they need help with?" className="w-full border p-3 rounded" rows={3} value={form.issue} onChange={e => setForm({...form, issue: e.target.value})} />
          <input placeholder="Preferred day" className="w-full border p-3 rounded" value={form.day} onChange={e => setForm({...form, day: e.target.value})} />
          <input required placeholder="Your name (payer/contact)" className="w-full border p-3 rounded" value={form.contactName} onChange={e => setForm({...form, contactName: e.target.value})} />
          <input required placeholder="Your phone" className="w-full border p-3 rounded" value={form.contactPhone} onChange={e => setForm({...form, contactPhone: e.target.value})} />
          <button className="w-full bg-emerald-700 text-white py-3 rounded font-semibold hover:bg-emerald-800">Request Visit</button>
        </form>
      </main>
    </div>
  );
}
