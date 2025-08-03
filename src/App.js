import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import HomePage from './pages/HomePage';
import MovieDetailPage from './pages/MovieDetailPage';
import BrowsePage from './pages/BrowsePage';
import './styles/global.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/movie/:id" element={<MovieDetailPage />} />
            <Route path="/tv/:id" element={<MovieDetailPage />} />
            <Route path="/movies" element={<BrowsePage type="movies" />} />
            <Route path="/tv-shows" element={<BrowsePage type="tv" />} />
            <Route path="/genres" element={<BrowsePage type="genres" />} />
            <Route path="/countries" element={<BrowsePage type="countries" />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
