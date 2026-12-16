import mongoose from "mongoose";
import messageModel from "../models/message.model.js";
import conversationModel from "../models/conversation.model.js";
import { AppError } from "../utils/AppError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { sendSuccess } from "../utils/apiResponse.js";


export const getMessages = asyncHandler(async (req, res) => {
    const userId = req.user.id;
    const { conversationId } = req.params;


    // Validate conversation ID
    if (!mongoose.isObjectIdOrHexString(conversationId)) {
        throw new AppError(400, "Invalid conversation ID");
    }


    // Verify conversation membership
    const conversation = await conversationModel.findOne({
        _id: conversationId,
        members: userId
    });


    if (!conversation) {
        throw new AppError(
            404,
            "Conversation not found or access denied"
        );
    }


    // Fetch latest 50 messages
    const messages = await messageModel.find({
        conversationId: conversation._id
    })
    .sort({ createdAt: -1, _id: -1 })
    .limit(50)
    .lean();


    // Arrange messages from oldest to newest
    messages.reverse();

    return sendSuccess(
        res,
        200,
        "Messages retrieved successfully",
        {
           messages
        }
    );
});