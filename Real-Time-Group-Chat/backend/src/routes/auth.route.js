import { Router } from "express"
import { rateLimit } from 'express-rate-limit';
import { loginValidator, registerValidator } from "../validators/auth.validator.js"
import { validate, validateLogin } from "../middlewares/validate.middleware.js"
import { AppError } from "../utils/AppError.js"
import { asyncHandler } from "../utils/asyncHandler.js"
import { login, logout, me, refresh, register } from "../controllers/auth.controller.js"
import { requireAuth } from "../middlewares/auth.middleware.js";


const router = Router()

const credentialsLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 30,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  skipSuccessfulRequests: true,
  handler: (_req, _res, next) => next(new AppError(429, 'Too many attempts. Try again in 15 minutes.')),
});



router.post("/auth/register", credentialsLimiter, registerValidator, validate, asyncHandler(register))
router.post("/auth/login", credentialsLimiter, loginValidator, validateLogin, asyncHandler(login))
router.post('/auth/refresh', asyncHandler(refresh));
router.post('/auth/logout', asyncHandler(logout));
router.get('/auth/me', requireAuth, asyncHandler(me));


export default router