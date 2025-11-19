import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchWeatherData } from '../services/apiService';

const HomePage = ({ theme, newsData }) => {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadWeatherData = async () => {
      try {
        const data = await fetchWeatherData();
        setWeatherData(data);
      } catch (error) {
        console.error('Error loading weather:', error);
      } finally {
        setLoading(false);
      }
    };

    loadWeatherData();
  }, []);

  return (
    <div className={theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'}>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center bg-gradient-to-r from-green-900 to-green-700">
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <div className="relative z-10 text-center px-4 max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 animate-fade-in">
            Experience the Excitement of Cricket
          </h1>
          <p className="text-xl md:text-2xl text-white mb-8 animate-fade-in-delay">
            Stay updated with latest matches, players, stats & more
          </p>
          <Link
            to="/fixtures"
            className="inline-block bg-yellow-400 text-gray-900 px-8 py-4 rounded-lg font-bold text-lg hover:bg-yellow-500 transition transform hover:scale-105"
          >
            See Fixtures
          </Link>
        </div>
      </section>

      {/* Video Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 text-green-700">
            Cricket Highlights
          </h2>
          <div className="max-w-4xl mx-auto">
            <div className="relative" style={{ paddingBottom: '56.25%', height: 0 }}>
              <iframe
                className="absolute top-0 left-0 w-full h-full rounded-lg shadow-xl"
                src="https://www.youtube.com/embed/5SN39U37kzg"
                title="Cricket Highlights"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-green-700">
            Explore Cricket Hub
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                title: 'Teams & Squads', 
                desc: 'Explore all teams, their squads, captains and history.',
                link: '/teams'
              },
              { 
                title: 'Fixtures & Results', 
                desc: 'Get the schedule for upcoming matches and view past outcomes.',
                link: '/fixtures'
              },
              { 
                title: 'Player Stats', 
                desc: 'View player profiles, batting & bowling stats.',
                link: '/players'
              }
            ].map((feature, idx) => (
              <Link
                key={idx}
                to={feature.link}
                className={`${theme === 'dark' ? 'bg-gray-800 hover:bg-gray-700' : 'bg-white hover:bg-gray-50'} p-6 rounded-lg shadow-lg hover:transform hover:-translate-y-2 transition duration-300`}
              >
                <h3 className="text-xl font-bold text-green-700 mb-3">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{feature.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className={`py-16 px-4 ${theme === 'dark' ? 'bg-gray-800' : 'bg-gray-100'}`}>
        <div className="container mx-auto">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="transform hover:scale-105 transition">
              <h3 className="text-5xl md:text-6xl font-bold text-green-700 mb-2">150+</h3>
              <p className="text-lg md:text-xl">Matches Played</p>
            </div>
            <div className="transform hover:scale-105 transition">
              <h3 className="text-5xl md:text-6xl font-bold text-green-700 mb-2">20</h3>
              <p className="text-lg md:text-xl">Teams Covered</p>
            </div>
            <div className="transform hover:scale-105 transition">
              <h3 className="text-5xl md:text-6xl font-bold text-green-700 mb-2">500+</h3>
              <p className="text-lg md:text-xl">Players Listed</p>
            </div>
          </div>
        </div>
      </section>

      {/* News Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-green-700">
            Latest Cricket News
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {newsData.map((news, idx) => (
              <article 
                key={idx} 
                className={`${theme === 'dark' ? 'bg-gray-800' : 'bg-gray-50'} rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition transform hover:-translate-y-1`}
              >
                <div className="h-48 bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center">
                  <span className="text-white text-6xl">🏏</span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-green-700 mb-2">{news.title}</h3>
                  <p className="mb-4 text-gray-600 dark:text-gray-300">{news.description}</p>
                  <button className="text-yellow-500 font-bold hover:text-yellow-600 transition">
                    Read More →
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;