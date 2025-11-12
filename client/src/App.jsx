// src/App.jsx
import React, { useState, useEffect } from 'react';
import BugForm from './components/BugForm';
import BugList from './components/BugList';
import { getBugs } from './api/bugs';

function App() {
  const [bugs, setBugs] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    const fetchBugs = async () => {
      try {
        const data = await getBugs();
        setBugs(data);
      } catch (err) {
        console.error('Error fetching bugs:', err);
      }
    };
    fetchBugs();
  }, []);

  const handleBugCreated = (newBug) => {
    setBugs((prevBugs) => [newBug, ...prevBugs]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      <nav className="bg-blue-600 text-white py-4 px-6 flex justify-between items-center shadow-md">
        <h1 className="text-2xl font-bold">Bug Tracker</h1>
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="bg-blue-500 hover:bg-blue-400 px-3 py-1 rounded"
        >
          {sidebarOpen ? 'Hide Sidebar' : 'Show Sidebar'}
        </button>
      </nav>

      <div className="flex flex-1">
        {sidebarOpen && (
          <aside className="w-64 bg-gray-800 text-white p-4 space-y-4">
            <h2 className="text-lg font-semibold">Navigation</h2>
            <ul className="space-y-2">
              <li className="hover:bg-gray-700 px-2 py-1 rounded cursor-pointer">All Bugs</li>
              <li className="hover:bg-gray-700 px-2 py-1 rounded cursor-pointer">Open Bugs</li>
              <li className="hover:bg-gray-700 px-2 py-1 rounded cursor-pointer">In Progress</li>
              <li className="hover:bg-gray-700 px-2 py-1 rounded cursor-pointer">Resolved</li>
            </ul>
          </aside>
        )}
        <main className="flex-1 p-6 space-y-6">
          <BugForm onBugCreated={handleBugCreated} />
          <BugList bugs={bugs} setBugs={setBugs} />
        </main>
      </div>

      <footer className="bg-gray-200 text-gray-700 py-4 mt-6 text-center text-sm">
        &copy; {new Date().getFullYear()} Bug Tracker App. All rights reserved.
      </footer>
    </div>
  );
}

export default App;
