import React from 'react';
import { Calendar, MapPin } from 'lucide-react';

const FixturesPage = ({ theme, fixturesData }) => {
  return (
    <div className={`min-h-screen pt-20 ${theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'}`}>
      {/* Page Hero */}
      <section className="bg-green-700 text-white py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Match Fixtures & Results</h1>
        <p className="text-xl">Stay updated with the latest schedule and outcomes.</p>
      </section>

      {/* Fixtures List */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {fixturesData.map((fixture, idx) => (
            <div 
              key={idx} 
              className={`${theme === 'dark' ? 'bg-gray-800' : 'bg-gray-50'} p-6 rounded-lg shadow-lg hover:shadow-xl transition transform hover:-translate-y-1`}
            >
              {/* Match Title */}
              <h3 className="text-xl font-bold text-green-700 mb-4 text-center">
                {fixture.match}
              </h3>
              
              {/* Match Details */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Calendar size={18} className="text-green-600" />
                  <p className={theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}>
                    <span className="font-semibold">Date:</span> {fixture.date}
                  </p>
                </div>
                
                <div className="flex items-center gap-2">
                  <MapPin size={18} className="text-green-600" />
                  <p className={theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}>
                    <span className="font-semibold">Venue:</span> {fixture.venue}
                  </p>
                </div>
              </div>

              {/* Status Badge */}
              {fixture.status && (
                <div className="mt-4">
                  <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
                    fixture.status === 'upcoming' 
                      ? 'bg-blue-100 text-blue-800' 
                      : fixture.status === 'live'
                      ? 'bg-red-100 text-red-800'
                      : 'bg-green-100 text-green-800'
                  }`}>
                    {fixture.status.charAt(0).toUpperCase() + fixture.status.slice(1)}
                  </span>
                </div>
              )}

              {/* Result (if completed) */}
              {fixture.result && (
                <div className="mt-4 p-3 bg-green-100 rounded-lg">
                  <p className="text-green-800 font-semibold text-center">
                    {fixture.result}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FixturesPage;