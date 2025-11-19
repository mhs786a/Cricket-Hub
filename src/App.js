import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import AIChat from './components/AIChat';
import HomePage from './pages/HomePage';
import TeamsPage from './pages/TeamsPage';
import FixturesPage from './pages/FixturesPage';
import PlayersPage from './pages/PlayersPage';
import GalleryPage from './pages/GalleryPage';
import ContactPage from './pages/ContactPage';

// Import data
import newsData from './data/news.json';
import teamsData from './data/teams.json';
import fixturesData from './data/fixtures.json';
import playersData from './data/players.json';
import galleryData from './data/gallery.json';

function App() {
  // Theme state with safe localStorage access
  const [theme, setTheme] = useState('light');

  // Load theme from localStorage after component mounts
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);
    document.body.className = savedTheme;
  }, []);

  // Save theme to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('theme', theme);
    document.body.className = theme;
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return (
    <Router>
      <div className={`min-h-screen ${theme === 'dark' ? 'bg-gray-900' : 'bg-white'}`}>
        <Header theme={theme} toggleTheme={toggleTheme} />
        
        <Routes>
          <Route path="/" element={<HomePage theme={theme} newsData={newsData} />} />
          <Route path="/home" element={<HomePage theme={theme} newsData={newsData} />} />
          <Route path="/teams" element={<TeamsPage theme={theme} teamsData={teamsData} />} />
          <Route path="/fixtures" element={<FixturesPage theme={theme} fixturesData={fixturesData} />} />
          <Route path="/players" element={<PlayersPage theme={theme} playersData={playersData} />} />
          <Route path="/gallery" element={<GalleryPage theme={theme} galleryData={galleryData} />} />
          <Route path="/contact" element={<ContactPage theme={theme} />} />
        </Routes>
        
        <Footer theme={theme} />
        <AIChat theme={theme} />
      </div>
    </Router>
  );
}

export default App;