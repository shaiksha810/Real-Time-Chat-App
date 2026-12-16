import conversationModel from "../models/conversation.model.js";
import userModel from "../models/user.model.js";
import { sendSuccess } from "../utils/apiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import mongoose from "mongoose";
import { AppError } from "../utils/AppError.js";


export const createPrivateConversation = asyncHandler(async (req, res) => {

    const senderId = req.user.id;
    const { receiverId } = req.body;

    // Validate receiver ID

    if (!receiverId) {
        throw new AppError(400, "Receiver ID is required");
    }

    if (
        typeof receiverId !== "string" ||
        !mongoose.isObjectIdOrHexString(receiverId)
    ) {
        throw new AppError(400, "Invalid receiver ID");
    }

    const sender = senderId.toString().toLowerCase();
    const receiver = receiverId.toLowerCase();

    // Prevent self-chat

    if (sender === receiver) {
        throw new AppError(400, "You cannot chat with yourself");
    }

    // Check receiver exists

    const existingUser = await userModel.findById(receiver);

    if (!existingUser) {
        throw new AppError(404, "Receiver not found");
    }

    // Generate privateKey

    const privateKey = [
    senderId.toString().toLowerCase(),
    receiverId.toLowerCase()
].sort().join(":");

    // Check existing conversation

    const existingConversation = await conversationModel.findOne({
        type: "private",
        privateKey
    });

    if (existingConversation) {

        return sendSuccess(
            res,
            200,
            "Conversation already exists",
            { conversation: existingConversation }
        );

    }

    // Create new conversation

    try {

        const conversation = await conversationModel.create({
            type: "private",
            privateKey,
            members: [sender, receiver],
            admins: [],
            createdBy: sender
        });

        return sendSuccess(
            res,
            201,
            "Conversation created successfully",
            { conversation }
        );

    } catch (error) {

        // Handle duplicate conversation race condition

        if (error.code === 11000 && error.keyPattern?.privateKey) {

            const conversation = await conversationModel.findOne({
                type: "private",
                privateKey
            });

            if (conversation) {

                return sendSuccess(
                    res,
                    200,
                    "Conversation already exists",
                    { conversation }
                );

            }
        }

        throw error;
    }

});






export const getConversations = asyncHandler(async (req, res) => {

    const userId = req.user.id;

    const conversations = await conversationModel.find({
        type: "private",
        members: userId
    })
    .populate("members", "_id name email avatar")
    .populate("lastMessage")
    .sort({ updatedAt: -1 });



    

    return sendSuccess(
        res,
        200,
        "Conversations retrieved successfully",
        { conversations }
    );

});