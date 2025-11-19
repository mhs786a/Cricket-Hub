import React, { useState } from 'react';
import { Search } from 'lucide-react';

const TeamsPage = ({ theme, teamsData }) => {
  const [searchTerm, setSearchTerm] = useState('');

  // Filter teams based on search term
  const filteredTeams = teamsData.filter(team =>
    team.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    team.captain.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className={`min-h-screen pt-20 ${theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'}`}>
      {/* Page Hero */}
      <section className="bg-green-700 text-white py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Explore Cricket Teams</h1>
        <p className="text-xl">Find details about squads, captains, and history.</p>
      </section>

      {/* Search Bar */}
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-md mx-auto relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search teams or captains..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 ${
              theme === 'dark' 
                ? 'bg-gray-800 border-gray-700 text-white' 
                : 'bg-white border-gray-300 text-gray-900'
            }`}
          />
        </div>
      </div>

      {/* Teams Grid */}
      <div className="container mx-auto px-4 pb-16">
        {filteredTeams.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTeams.map((team, idx) => (
              <div 
                key={idx} 
                className={`${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition transform hover:-translate-y-2`}
              >
                <div className="h-48 bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center">
                  <span className="text-white text-7xl">{team.flag || '🏏'}</span>
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-2xl font-bold text-green-700 mb-2">{team.name}</h3>
                  <p className={`text-lg ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                    Captain: <span className="font-semibold">{team.captain}</span>
                  </p>
                  {team.ranking && (
                    <p className="mt-2 text-sm text-gray-500">
                      World Ranking: #{team.ranking}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-xl text-gray-500">No teams found matching "{searchTerm}"</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TeamsPage;