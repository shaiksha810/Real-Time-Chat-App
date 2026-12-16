import mongoose from "mongoose";

import messageModel from "../models/message.model.js";
import conversationModel from "../models/conversation.model.js";


export function registerMessageEvents(io, socket) {

    socket.on("send_message", async (data, callback) => {

        const reply = typeof callback === "function" ? callback : () => {};

        try {

            const { conversationId, content } = data || {};
            const senderId = socket.data.userId;


            // Validate conversation ID
            if (
                typeof conversationId !== "string" ||
                !mongoose.isObjectIdOrHexString(conversationId)
            ) {

                return reply({
                    success: false,
                    message: "Invalid conversation ID"
                });
            }


            // Validate message content
            if (
                typeof content !== "string" ||
                !content.trim()
            ) {
                return reply({
                    success: false,
                    message: "Message cannot be empty"
                });
            }


            if (content.trim().length > 2000) {
                return reply({
                    success: false,
                    message: "Message is too long"
                });
            }


            // Verify conversation membership
            const conversation = await conversationModel.findOne({
                    _id: conversationId,
                    members: senderId
                });


            if (!conversation) {
                return reply({
                    success: false,
                    message: "Conversation not found or access denied"
                });
            }


            // Save message in MongoDB
            const message = await messageModel.create({
                conversationId: conversation._id,
                senderId,
                content: content.trim(),
                messageType: "text",
                readBy: [senderId]
            });


            // Update conversation's last message
            await conversationModel.findByIdAndUpdate(
                conversation._id,
                {
                    $set: {
                        lastMessage: message._id
                    }
                }
            );


            // Get every member's personal room
            const userRooms = conversation.members.map(
                memberId => `user:${memberId.toString()}`
            );


            // Broadcast message to all members
            io.to(userRooms).emit(
                "new_message",
                message.toObject()
            );


            // Send acknowledgement
            reply({
                success: true,
                message: "Message sent successfully",
                data: { message }
            });


        } catch (error) {
            console.error("Send message error:", error);
            reply({
                success: false,
                message: "Failed to send message"
            });
        }
    });
}