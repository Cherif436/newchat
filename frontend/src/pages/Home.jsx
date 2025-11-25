import React from 'react'
import { useChatStore } from '../store/useChatStore'
import Sidebar from '../components/Sidebar'
import NoChatSelected from '../components/NoChatSelected'
import ChatContainer from '../components/ChatContainer'

const Home = () => {
  const { selectedUser } = useChatStore()

  return (
    <div className='h-screen bg-base-200'>
      <div className='flex items-center justify-center px-4 pt-20'>
        <div className='bg-base-100 rounded-lg shadow-xl max-w-6xl w-full h-[calc(100vh-8rem)]'>
          {/* sidebar  */}
          <div className='flex h-full overflow-hidden rounded-lg'>
            <Sidebar />
            {!selectedUser ? <NoChatSelected /> : <ChatContainer />}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
