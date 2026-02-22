import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import Header from './components/home/Header'
import Footer from './components/home/Footer'
import CategoriesPage from './pages/CategoriesPage'
import CategoryPage from './pages/CategoryPage'
import LoginPage from './pages/LoginPage'
import CreateProfile from './pages/CreateProfile'
import CategoryDetailsPage from './pages/CategoryDetailsPage'
import SearchProjects from './pages/SearchProjects'
import SearchCompletePage from './pages/SearchCompletePage'
import { PAGE_URLS } from '../constants'
import CostsAndFinancingPage from './pages/CostsAndFinancingPage'
import BlogsPage from './pages/BlogsPage'
import BlogDetailsPage from './pages/BlogDetailsPage'
import Dashboards from './pages/Dashboards'

function App() {

  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/categories" element={<CategoriesPage />} />
        <Route path="/categories/:categoryTitle" element={<CategoryPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/create-profile" element={<CreateProfile />} />
        <Route
          path="/categories/:categoryTitle/details"
          element={<CategoryDetailsPage />}
        />
        <Route path="/search" element={<SearchProjects />} />
        <Route path="/search/complete" element={<SearchCompletePage />} />
        <Route path={PAGE_URLS.costs_and_financing} element={<CostsAndFinancingPage />} />
        <Route path={PAGE_URLS.blogs} element={<BlogsPage />} />
        <Route path="/blog/:blogslug" element={<BlogDetailsPage />} />
        <Route path={PAGE_URLS.dashboards} element={<Dashboards />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App
