import { env } from "../config/env.js";
import { createUser, findUserByEmail, findUserByIdWithRefreshToken, updateRefreshToken } from "../DAO/user.dao.js";
import { sendSuccess } from "../utils/apiResponse.js";
import { AppError } from "../utils/AppError.js";
import { issueTokens, verifyRefreshToken } from '../utils/jwt.js';


const cookieName = 'refreshToken';
const cookieOptions = Object.freeze({
  httpOnly: true,
  secure: env.nodeEnv === 'production',
  sameSite: 'strict',
  path: '/api/auth/refresh',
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



export async function refresh(req, res) {
  
  const token = req.cookies[cookieName];
  
  if (!token) throw new AppError(401, 'Session expired. Please sign in again.');

  const payload = verifyRefreshToken(token);
  const user = await findUserByIdWithRefreshToken(payload.id);

  if (!user || user.refreshToken !== token) {
    throw new AppError(401, 'Session expired. Please sign in again.');
  }

  const tokens = issueTokens({ id: String(user._id), email: user.email });
  const updated = await updateRefreshToken(String(user._id), tokens.refreshToken, token);

  if (!updated) throw new AppError(401, 'Session expired. Please sign in again.');

  setRefreshCookie(res, tokens.refreshToken);
  sendSuccess(res, 200, 'Session refreshed', {
    user: toPublicUser(updated), accessToken: tokens.accessToken,
  });

}




export async function logout(req, res) {
  res.clearCookie(cookieName, cookieOptions);
  const token = req.cookies[cookieName];
  if (token) {
    const payload = verifyRefreshToken(token);
    await clearRefreshToken(payload.id, token);
  }
  sendSuccess(res, 200, 'Logged out', {});
}


export function me(req, res) {

  // console.log(req)
  
  sendSuccess(res, 200, 'Profile retrieved', { user: toPublicUser(req.user) });
}