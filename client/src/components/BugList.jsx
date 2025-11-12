// src/components/BugList.jsx
import React from 'react';
import BugItem from './BugItem';

function BugList({ bugs, setBugs }) {
  const handleBugUpdate = (updatedBug) => {
    setBugs(bugs.map((bug) => (bug._id === updatedBug._id ? updatedBug : bug)));
  };

  const handleBugDelete = (deletedId) => {
    setBugs(bugs.filter((bug) => bug._id !== deletedId));
  };

  return (
    <div className="space-y-4">
      {bugs.map((bug) => (
        <BugItem key={bug._id} bug={bug} onUpdate={handleBugUpdate} onDelete={handleBugDelete} />
      ))}
    </div>
  );
}

export default BugList;
