import cloudinary from "../lib/cloudinary.js";
import { getReceiverSocketId, io } from "../lib/socket.js";
import Message from "../models/message.model.js";
import User from "../models/user.model.js";

export const getUsers = async (req, res) => {
  try {
    const loggedInUserId = req.user._id;
    const filteredUsers = await User.find({
      _id: { $ne: loggedInUserId }
    }).select("-password")
    res.status(200).json(filteredUsers)
  } catch (error) {
    console.log("error in getUsers ", error);
    res.status(500).json({ message: "Internal Server Error" })
  }
}

export const getMessages = async (req, res) => {
  try {
    const senderId = req.user._id;
    const { id: receiverId } = req.params;

    const messages = await Message.find({
      $or: [
        { senderId: senderId, receiverId: receiverId },
        { senderId: receiverId, receiverId: senderId }
      ]
    })

    res.status(200).json(messages)
  } catch (error) {
    console.log("error in get messages ", error);
    res.status(500).json({ message: "Internal Server Error" })
  }
}

export const sendMessage = async (req, res) => {
  try {
    const { text, image } = req.body;
    const { receiverId } = req.params;
    const senderId = req.user._id;

    let imageUrl;
    if(image) {
      const result = await cloudinary.uploader.upload(image);
      imageUrl = result.secure_url
    }
    const message = new Message({
      senderId,
      receiverId,
      text,
      image: imageUrl,
    })
    await message.save()

    const receiverSocketId = getReceiverSocketId(receiverId)

    if(receiverSocketId) {
      io.to(receiverSocketId).emit("message", message)
    }

    res.status(201).json(message)
  } catch (error) {
    console.log("error in send messages ", error);
    res.status(500).json({ message: "Internal Server Error" })
  }
}