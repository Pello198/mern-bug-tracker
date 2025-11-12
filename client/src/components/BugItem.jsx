// src/components/BugItem.jsx
import React, { useState } from 'react';
import { updateBug, deleteBug } from '../api/bugs';

const BugItem = ({ bug, onUpdate, onDelete }) => {
  const [status, setStatus] = useState(bug.status);
  const [loading, setLoading] = useState(false);

  const handleStatusChange = async (e) => {
    const newStatus = e.target.value;
    setStatus(newStatus);
    setLoading(true);
    try {
      const updatedBug = await updateBug(bug._id, { ...bug, status: newStatus });
      onUpdate(updatedBug);
    } catch (err) {
      console.error('Error updating bug:', err);
      setStatus(bug.status);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    setLoading(true);
    try {
      await deleteBug(bug._id);
      onDelete(bug._id);
    } catch (err) {
      console.error('Error deleting bug:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white shadow-md rounded-lg p-4 mb-4 flex flex-col sm:flex-row sm:justify-between sm:items-center">
      <div>
        <h3 className="text-lg font-semibold">{bug.title}</h3>
        <p className="text-gray-600">{bug.description}</p>
      </div>
      <div className="mt-2 sm:mt-0 flex items-center gap-2">
        <select
          value={status}
          onChange={handleStatusChange}
          disabled={loading}
          className="border rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="open">Open</option>
          <option value="in-progress">In Progress</option>
          <option value="resolved">Resolved</option>
        </select>
        <button
          onClick={handleDelete}
          disabled={loading}
          className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 disabled:opacity-50"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default BugItem;
