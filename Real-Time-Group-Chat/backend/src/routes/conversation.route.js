import { Router } from "express";

import { requireAuth } from "../middlewares/auth.middleware.js";

import {
    createPrivateConversation,
    getConversations
} from "../controllers/conversation.controller.js";

import { getMessages } from "../controllers/message.controller.js";

const router = Router();

router.post(
    "/conversations/private",
    requireAuth,
    createPrivateConversation
);

router.get(
    "/conversations",
    requireAuth,
    getConversations
);

router.get(
    "/conversations/:conversationId/messages",
    requireAuth,
    getMessages
);

export default router;