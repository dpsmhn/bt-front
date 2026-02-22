import React from 'react'
import BlogCard from './BlogCard';

const SecondBlogSection = () => {
  return (
    <div className='py-16 grid grid-cols-2 gap-3'>
        {/* second blog card */}
        {
            Array.from({length : 2}).map((_,index)=>{
                return (
                  <BlogCard key={index}/>
                );
            })
        }
    </div>
  )
}

export default SecondBlogSection
