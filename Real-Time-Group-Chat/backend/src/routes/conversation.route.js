import { Router } from "express";
import { requireAuth } from "../middlewares/auth.middleware.js";
import { createPrivateConversation, getConversations } from "../controllers/conversation.controller.js";

const conversationRouter = Router();

conversationRouter.post( "/conversations/private", requireAuth, createPrivateConversation );
conversationRouter.get( "/conversations", requireAuth, getConversations );

export default conversationRouter;