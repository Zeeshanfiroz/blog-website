import React from 'react'
import appwriteService from "../appwrite/config"
import {Link, useNavigate} from 'react-router-dom'
import { useSelector } from 'react-redux'
import { FiEdit2 } from 'react-icons/fi'
import { FiTrash2 } from 'react-icons/fi'

function PostCard({$id, title, featuredImage, userid}) {
    const navigate = useNavigate()
    const userData = useSelector((state) => state.auth.userData)
    
  const isAuthor = userData?.$id === userid

  const deletePost = () => {
    appwriteService.deletePost($id).then((status) => {
        if (status) {
            appwriteService.deleteFile(featuredImage);
            // Optionally refresh the page or update the posts list
            window.location.reload();
        }
    });
  }

  return (
    <div className='w-full bg-gray-100 rounded-xl p-4 relative group hover:shadow-lg transition-all duration-200'>
        <Link to={`/post/${$id}`}>
            <div className='w-full justify-center mb-4'>
                <img src={appwriteService.getFilePreview(featuredImage)} alt={title}
                className='rounded-xl' />
            </div>
            <h2
            className='text-xl font-bold'
            >{title}</h2>
        </Link>
        
        {isAuthor && (
            <div className='absolute top-2 right-2 flex gap-2'>
                <button 
                    className='p-2 rounded-full bg-gray-100 hover:bg-green-100 text-green-600 transition-all duration-200'
                    onClick={() => navigate(`/edit-post/${$id}`)}
                >
                    <FiEdit2 className="w-5 h-5" />
                </button>
                <button
                    className='p-2 rounded-full bg-gray-100 hover:bg-red-100 text-red-600 transition-all duration-200'
                    onClick={deletePost}
                >
                    <FiTrash2 className="w-5 h-5" />
                </button>
            </div>
        )}
    </div>
  )
}


export default PostCard