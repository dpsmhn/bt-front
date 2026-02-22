import React from 'react'
import AddProfilePhotoSection from './AddProfilePhotoSection'
import EditProfileForm from './EditProfileForm'

const EditProfileMenuContent = () => {
  return (
    <div className='space-y-5'>
        <h3 className='text-3xl font-semibold uppercase'>Edit Profile</h3>
      <AddProfilePhotoSection/>
      <EditProfileForm/>
    </div>
  )
}

export default EditProfileMenuContent
