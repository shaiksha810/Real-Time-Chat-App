import mongoose from "mongoose";
import conversationModel from "../models/conversation.model.js";

export function registerConversationEvents(socket) {

    socket.on( "join_conversation", async (data, callback) => {

            try {

                const { conversationId } = data || {};
                const userId = socket.data.userId;


                // Validate conversation ID
                if (
                    typeof conversationId !== "string" ||
                    !mongoose.isObjectIdOrHexString(conversationId)
                ) {

                    return callback?.({
                        success: false,
                        message: "Invalid conversation ID"
                    });
                }


                // Verify membership
                const conversation = await conversationModel.findOne({
                        _id: conversationId,
                        members: userId
                    });


                if (!conversation) {
                    return callback?.({
                        success: false,
                        message: "Conversation not found or access denied"
                    });
                }


                // Join conversation room
                const room = `conversation:${conversation._id}`;
                await socket.join(room);


                console.log(
                    `User ${userId} joined ${room}`
                );


                callback?.({
                    success: true,
                    message: "Conversation joined successfully",
                    conversationId: conversation._id.toString()
                });


            } catch (error) {
                console.error(error);

                callback?.({
                    success: false,
                    message: "Failed to join conversation"
                });
            }
        }
    );


    // Leave conversation room
    socket.on("leave_conversation", async (data) => {
        try {
            const { conversationId } = data || {};

            if (
                typeof conversationId !== "string" ||
                !mongoose.isObjectIdOrHexString(conversationId)
            ) return;


            const room = `conversation:${conversationId.toLowerCase()}`;
            await socket.leave(room);
            console.log( `User ${socket.data.userId} left ${room}` );

        } catch (error) {
            console.error(error);
        }
    });

}