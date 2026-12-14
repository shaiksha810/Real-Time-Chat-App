import { env } from "../config/env.js";
import { createUser, findUserByEmail, updateRefreshToken } from "../DAO/user.dao.js";
import userModel from "../models/user.model.js";
import { sendSuccess } from "../utils/apiResponse.js";
import { AppError } from "../utils/AppError.js";
import { issueTokens } from '../utils/jwt.js';


const cookieName = 'refreshToken';
const cookieOptions = Object.freeze({
  httpOnly: true,
  secure: env.nodeEnv === 'production',
  sameSite: 'strict',
  path: '/api/v1/auth',
});
const maxAge = 7 * 24 * 60 * 60 * 1000;


function toPublicUser(user) {
  return { id: String(user._id), name: user.name, email: user.email, createdAt: user.createdAt };
}

function setRefreshCookie(res, token) {
  res.cookie(cookieName, token, { ...cookieOptions, maxAge });
}


async function establishSession(user, res) {
  const tokens = issueTokens({ id: String(user._id), email: user.email });
  const updated = await updateRefreshToken(String(user._id), tokens.refreshToken);
  if (!updated) throw new AppError(401, 'Authentication required');
  setRefreshCookie(res, tokens.refreshToken);
  return { user: toPublicUser(updated), accessToken: tokens.accessToken };
}


export async function register(req, res) {
  const { name, email, password } = req.body;
  const user = await createUser({ name, email, password });
  sendSuccess(res, 201, 'Account created', await establishSession(user, res));
}


export async function login(req, res) {

    const { email, password } = req.body;
    const user = await findUserByEmail(email);

    if (!user) {
        throw new AppError(401, "Invalid credentials");
    }
    const matches = await user.comparePassword(password);

    if (!matches) {
        throw new AppError(401, "Invalid credentials");
    }

    const data = await establishSession(user, res);
    sendSuccess(res, 200, "Login successful", data);
}