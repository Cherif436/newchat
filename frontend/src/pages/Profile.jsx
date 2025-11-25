import React, { useState } from 'react'
import { useAuthStore } from '../store/useAuthStore'
import toast from 'react-hot-toast'
import { Camera } from 'lucide-react'

const Profile = () => {
  const { updateProfile, isUpdatingProfile, authUser } = useAuthStore()
  const [selectedImage, setSelectedImage] = useState(null)
  const [imagePreview, setImagePreview] = useState(null)

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if(!file) return;

    setImagePreview(URL.createObjectURL(file))

    const reader = new FileReader()
    reader.onloadend = () => {
      setSelectedImage(reader.result)
    }
    reader.readAsDataURL(file)
  }

  const handleSubmit = async () => {
    if(!selectedImage) {
      return toast.error("Please select an image")
    }
    await updateProfile({ profilePic: selectedImage })
  }

  return (
    <div className='flex items-center justify-center mt-12'>
      <div className='bg-white shadow-lg p-8 rounded-xl w-[400px]'>
        {/* Profile Image Upload */}
        <div className='relative w-32 h-32 mx-auto'>
          <img src={imagePreview || authUser?.profilePic || "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"} alt='Profile picture' className='object-cover w-32 h-32 border rounded-full' />
          <label htmlFor='profile-upload' className='absolute p-2 text-white transition rounded-full cursor-pointer bottom-1 right-1 bg-black/70 hover:bg-black'>
            <Camera size={18} />
          </label>
          <input id="profile-upload" type="file" accept='image/*' onChange={handleImageChange} className='hidden' />
        </div>
        <p className="mt-2 text-center text-gray-600">
          Click the camera icon to change profile pic
        </p>

        {/* User Info */}
        <div className='mt-6'>
          <label htmlFor='' className='block mb-1 text-sm text-gray-600'>
            Name
          </label>
          <input type='text' value={authUser.name} readOnly className='w-full p-3 text-gray-600 bg-gray-100 border rounded-lg cursor-not-allowed' />
          <label htmlFor='' className='block mb-1 text-sm text-gray-600'>
            Email
          </label>
          <input type='email' value={authUser.email} readOnly className='w-full p-3 text-gray-600 bg-gray-100 border rounded-lg cursor-not-allowed' />
        </div>
        <p className='mt-4 text-sm text-gray-600'>
          Member since: {authUser?.createdAt}
        </p>

        {/* UPDATE BUTTON */}
        <button onClick={handleSubmit} disabled={isUpdatingProfile} className='w-full py-2 mt-5 text-white transition bg-black rounded-lg hover:bg-gray-900'>
          {isUpdatingProfile ? "Updating..." : "Update"}
        </button>
      </div>
    </div>
  )
}

export default Profile
