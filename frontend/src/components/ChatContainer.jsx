import React, { useEffect, useRef } from 'react'
import { useAuthStore } from '../store/useAuthStore'
import { useChatStore } from '../store/useChatStore'
import ChatHeader from './ChatHeader'
import MessageSkeleton from './MessageSkeleton'
import MessageInput from './MessageInput'
import { formatMessageTime } from '../lib/utils'

const ChatContainer = () => {
  const { messages,
    getMessages,
    isMessagesLoading,
    selectedUser,
    subscribeToMessages,
    unsubscribeFromMessages, } = useChatStore()
  const { authUser } = useAuthStore()
  const messageEndRef = useRef()
  useEffect(() => {
    getMessages(selectedUser._id)
    subscribeToMessages()
    return () => unsubscribeFromMessages()
  }, [selectedUser._id, getMessages, subscribeToMessages, unsubscribeFromMessages])

  useEffect(() => {
    if(messageEndRef.current && messages) {
      messageEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages])

  if(isMessagesLoading) {
    return (
      <div className='flex flex-col flex-1 oveflow-auto'>
        <ChatHeader />
        <MessageSkeleton />
        <MessageInput />
      </div>
    )
  }

  return (
    <div className='flex flex-col flex-1 overflow-auto'>
      <ChatHeader />
      <div className='items-center justify-center flex-1 p-4 space-y-4 overflow-y-auto'>
        {messages.map((message) => (
          <div key={message._id} className={`flex items-end ${message.senderId === authUser._id ? "justify-end" : "justify-start"}`} ref={messageEndRef}>
            <div className={`w-10 h-10 overflow-hidden border shrink-0 ${message.senderId === authUser._id ? "order-2 ml-3" : "order-1 mr-3"}`}>
              <div className='border size-10'>
                <img src={message.senderId === authUser._id ? authUser?.profilePic || "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp" : "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"} alt='Profile pic' className='object-cover w-full h-full' />
              </div>
              
            </div>            

            <div className={`max-w-xs sm:max-w-sm md:max-w-md px-4 py-2 rounded-xl text-sm ${message.senderId === authUser._id ? "order-1 mr-3 bg-blue-400/20 text-black border-2" : "order-2 ml-3 bg-gray-200 text-black"}`}>
              {message.image && (
                <img src={message.image} alt='Attachment' className='sm:max-w-[200px] rounded-md mb-2' />
              )}
              {message.text && <p>{message.text}</p>}
            </div>

            <div className={`block text-[10px] mt-1 text-right text-gray-800 ${message.senderId === authUser._id ? "order-1 mr-3" : "order-1 ml-3"}`}>
              <time className='text-xs opacity-50'>
                {formatMessageTime(message.createdAt)}
              </time>
            </div>
          </div>
        ))}
      </div>

      <MessageInput />
    </div>
  )
}

export default ChatContainer
