import userModel from "../models/user.model.js";
import { AppError } from "../utils/AppError.js";
import { sendSuccess } from "../utils/apiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const searchUser = asyncHandler(async (req, res) => {

    const { email } = req.query;

    if (typeof email !== "string" || !email.trim()) {
        throw new AppError(400, "Email is required");
    }

    const normalizedEmail = email.trim().toLowerCase();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
        throw new AppError(400, "Invalid email format");
    }

    const user = await userModel.findOne({
        email: normalizedEmail
    }).select("_id name email avatar");

    if (!user) {
        throw new AppError(404, "User not found");
    }

    if (user._id.toString() === req.user.id) {
        throw new AppError(400, "You cannot search yourself");
    }

    return sendSuccess(res, 200, "User found successfully", {
        user
    });

});