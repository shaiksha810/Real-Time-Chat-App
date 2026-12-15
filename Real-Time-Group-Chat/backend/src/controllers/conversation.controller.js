import mongoose from "mongoose";
import conversationModel from "../models/conversation.model.js";
import userModel from "../models/user.model.js";
import { AppError } from "../utils/AppError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { sendSuccess } from "../utils/apiResponse.js";
// import messageModel from "../models/message.model.js";
import "../models/message.model.js";



export const createPrivateConversation = asyncHandler(

    async (req, res) => {

        const senderId = req.user.id;
        const { receiverId } = req.body;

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
        const receiverUserId = receiverId.toLowerCase();

        if (sender === receiverUserId) {
            throw new AppError(400, "You cannot chat with yourself");
        }

        const receiver = await userModel.findById(receiverUserId);

        if (!receiver) {
            throw new AppError(404, "Receiver not found");
        }

        // Generate unique private key
        const privateKey = [sender, receiverUserId]
            .sort()
            .join(":");

        // Check existing conversation
        const existingConversation =
            await conversationModel.findOne({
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

        try {

            const conversation = await conversationModel.create({
                type: "private",
                privateKey,
                members: [sender, receiverUserId],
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

            if (error.code === 11000 && error.keyPattern?.privateKey) {

                const conversation =
                    await conversationModel.findOne({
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

    }
);










export const getConversations = asyncHandler(async (req, res) => {

    const userId = req.user.id;

    const conversations = await conversationModel.find({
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