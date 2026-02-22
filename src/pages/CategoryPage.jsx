import React from 'react'
import CategoryHero from '../components/category/CategoryHero'
import CategoryDetails from '../components/category/CategoryDetails'
import CategoryDetailsHeader from '../components/category/CategoryDetailsHeader'

const CategoryPage = () => {
  return (
    <div>
      <CategoryHero />
      <div className='w-4/5 mx-auto my-10'>
        <CategoryDetailsHeader />
        <CategoryDetails />
      </div>
    </div>
  );
}

export default CategoryPage
