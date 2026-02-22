import React from 'react'
import FirstBlogSection from '../components/blogs/FirstBlogSection'
import SecondBlogSection from '../components/blogs/SecondBlogSection'
import ThirdBlogSection from '../components/blogs/ThirdBlogSection'
import FourthBlogSection from '../components/blogs/FourthBlogSection'
import FifthBlogSection from '../components/blogs/FifthBlogSection'

const BlogsPage = () => {
  return (
    <div className='mt-20'>
      <div className='w-[60%] mx-auto'>
        <FirstBlogSection/>
        {/* <SecondBlogSection/> */}
        <ThirdBlogSection/>
        <FourthBlogSection/>
        <FifthBlogSection/>
      </div>
    </div>
  )
}

export default BlogsPage
