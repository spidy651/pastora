import React from 'react'
import appwriteService from "../appwrite/config"
import { Link } from 'react-router-dom'

function PostCard({ $id, title, featuredImage }) {
  console.log('Featured Image:', featuredImage);
console.log('Image URL:', featuredImage ? appwriteService.getFilePreview(featuredImage) : 'No image');

  return (
    <Link to={`/post/${$id}`}>
      <div className='w-full bg-white shadow-md rounded-xl p-4 hover:shadow-lg transition-all duration-200'>
        <div className='w-full flex justify-center mb-4'>
          {featuredImage ? (
            <img
              src={appwriteService.getFilePreview(featuredImage)}
              alt={title}
              className='rounded-xl w-full max-h-60 object-cover'
            />
          ) : (
            <div className='w-full h-60 bg-gray-200 flex items-center justify-center rounded-xl text-gray-500'>
              No Image
            </div>
          )}
        </div>
        <h2 className='text-xl font-semibold text-gray-800 text-center'>
          {title}
        </h2>
      </div>
    </Link>
  )
}

export default PostCard
