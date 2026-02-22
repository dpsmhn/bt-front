import React, { useState } from 'react'
import CreateProfileForm1 from '../components/create-profile/CreateProfileForm1';
import CreateProfileForm2 from '../components/create-profile/CreateProfileForm2';
import CreateProfileForm3 from '../components/create-profile/CreateProfileForm3';


const CreateProfile = () => {
    const [formState, setFormState] = useState(1)
  return (
    <div className="mt-20 py-16 flex items-center justify-center">
      <div className="w-[65%]">
        {
          formState === 1 ? <CreateProfileForm1 setFormState={setFormState}/> : formState === 2 ? <CreateProfileForm2 setFormState={setFormState}/> : formState === 3 ? <CreateProfileForm3 setFormState={setFormState}/> : null
        }
      </div>
    </div>
  );
}

export default CreateProfile
