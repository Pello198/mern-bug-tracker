// src/components/BugForm.jsx
import React, { useState } from 'react';
import { createBug } from '../api/bugs';

function BugForm({ onBugCreated }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('open');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const newBug = await createBug({ title, description, status });
      onBugCreated(newBug);
      setTitle('');
      setDescription('');
      setStatus('open');
    } catch (err) {
      console.error('Error creating bug:', err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow space-y-4">
      <h2 className="text-xl font-bold">Report a Bug</h2>
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full border px-2 py-1 rounded"
        required
      />
      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="w-full border px-2 py-1 rounded"
        required
      />
      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        className="w-full border px-2 py-1 rounded"
      >
        <option value="open">Open</option>
        <option value="in-progress">In Progress</option>
        <option value="resolved">Resolved</option>
      </select>
      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-500"
      >
        Submit
      </button>
    </form>
  );
}

export default BugForm;
