import { Router } from "express"
import { requireAuth } from "../middlewares/auth.middleware.js";
import { searchUser } from "../controllers/user.controller.js";

const userRouter = Router()


userRouter.get("/users/search", requireAuth, searchUser);

export default userRouter