import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import SplashScreen from './Pages/SplashScreen/index';
import Categories from './Pages/Category/index';
import PropertyExploration from "./Pages/PropertyExploration/index"

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<SplashScreen />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/explore-properties" element={<PropertyExploration />} />


      </Routes>
    </Router>
  );
};

export default App;
