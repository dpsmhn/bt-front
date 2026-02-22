import React from 'react'
import CategoriesHero from '../components/categories/CategoriesHero'
import CategoriesSection from '../components/categories/CategoriesSection'
import FindProSection from '../components/categories/FindProSection'
import BrowseBestPros from '../components/categories/BrowseBestPros'

const CategoriesPage = () => {
  const shoot = (id) => {
    setLoading(true);
    fetch(
      "https://bt.kryptonfun.in/api/get_categoriesbyid/" +
        id
    )
      .then((response) => response.json())
      .then((json) => setCategories(json))
      .finally(() => {
        setLoading(false);
      });
  };
  return (
    <div>
      <CategoriesHero/>
      <CategoriesSection/>
      <FindProSection/>
      <BrowseBestPros/>
    </div>
  )
}

export default CategoriesPage
