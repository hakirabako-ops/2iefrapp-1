'use client';

import React from 'react';


function Cours() {
  const coursList = [
    {
      id: 1,
      titre: 'DevFrontend',
    },
    {
      id: 2,
      titre: 'CSBD',
    },
    {
      id: 3,
      titre: 'Anglais',
    },
    {
      id: 4,
      titre: 'Généralités et types d\'IA',
    },
  ];

  return (
    <div className="bg-white rounded-xl shadow-lg p-2">
      <h2 className="text-2xl font-bold text-indigo-900 mb-6 flex items-center">
        <svg
          className="w-6 h-6 mr-2"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
          />
        </svg>
        Liste des Cours
      </h2>

      <div className="space-y-2">
        {coursList.map((cours) => (
          <div key={cours.id} className="text-lg text-gray-800">
            {cours.id}. {cours.titre}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Cours;