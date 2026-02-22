import React, { useRef, useState } from 'react'
import { Button } from '../../ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '../../ui/avatar'

const AddProfilePhotoSection = () => {
    const [image,setImage] = useState(null)
    const fileInputRef = useRef()

    const handleChangeImage = (e)=>{
        const file = e.target.files[0]
        if(file){
            setImage(file)
        }
    }
  // return (
  //   <div className="space-y-4 flex flex-col items-center justify-center w-fit">
  //     {!image ? (
  //       <Avatar className="size-28">
  //         <AvatarImage src="https://github.com/shadcn.png" />
  //         <AvatarFallback>RR</AvatarFallback>
  //       </Avatar>
  //     ) : (
  //       <Avatar className="size-28 border">
  //         <AvatarImage src={URL.createObjectURL(image)} className='object-cover'/>
  //         <AvatarFallback>RR</AvatarFallback>
  //       </Avatar>
  //     )}
  //     <Button
  //       variant={"outline"}
  //       onClick={() => fileInputRef?.current?.click()}
  //       className='px-10'
  //     >
  //       Add Photo
  //     </Button>

  //     <input
  //       type="file"
  //       accept="image/*"
  //       className="hidden"
  //       ref={fileInputRef}
  //       onChange={handleChangeImage}
  //     />
  //   </div>
  // );
}

export default AddProfilePhotoSection
