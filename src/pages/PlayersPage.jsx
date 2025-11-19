import React from 'react';

const PlayersPage = ({ theme, playersData }) => {
  return (
    <div className={`min-h-screen pt-20 ${theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'}`}>
      {/* Page Hero */}
      <section className="bg-green-700 text-white py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Player Profiles</h1>
        <p className="text-xl">Explore batting & bowling stats of top cricketers.</p>
      </section>

      {/* Players Section */}
      <div className="container mx-auto px-4 py-16">
        {Object.keys(playersData).map((teamName, idx) => (
          <div key={idx} className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-green-700 mb-8">
              {teamName}
            </h2>
            
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
              {playersData[teamName].map((player, pidx) => (
                <div 
                  key={pidx} 
                  className={`${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow-lg overflow-hidden text-center hover:transform hover:-translate-y-2 transition`}
                >
                  {/* Player Image Placeholder */}
                  <div className="h-48 bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center">
                    <span className="text-white text-5xl">👤</span>
                  </div>
                  
                  {/* Player Info */}
                  <div className="p-4">
                    <h3 className="font-bold text-green-700 mb-1">{player.name}</h3>
                    <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                      {player.role}
                    </p>
                    
                    {/* Additional Stats if available */}
                    {player.matches && (
                      <p className="text-xs mt-2 text-gray-500">
                        Matches: {player.matches}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PlayersPage;