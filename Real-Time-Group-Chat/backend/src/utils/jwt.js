import { randomUUID } from 'node:crypto';
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { AppError } from './AppError.js';

// console.log(env)


const issuer = "real-time-group-chat";
export function issueTokens(user) {


  const payload = { id: String(user.id), email: user.email };
  return {
    accessToken: jwt.sign(payload, env.accessTokenSecret, {
      algorithm: 'HS256', expiresIn: '15m', issuer, audience: 'downbot:access', jwtid: randomUUID(),
    }),
    refreshToken: jwt.sign(payload, env.refreshTokenSecret, {
      algorithm: 'HS256', expiresIn: '7d', issuer, audience: 'downbot:refresh', jwtid: randomUUID(),
    }),
  };
}


export function verifyAccessToken(token) {

    try {
        return jwt.verify(token, env.accessTokenSecret, {
            algorithms: ["HS256"],
            issuer,
            audience: "downbot:access"
        });

    } catch (error) {

        if (error.name === "TokenExpiredError") {
            throw new AppError(401, "Access token expired");
        }

        if (
            error.name === "JsonWebTokenError" ||
            error.name === "NotBeforeError"
        ) {
            throw new AppError(401, "Invalid access token");
        }

        throw error;
    }
}


export function verifyRefreshToken(token) {
  return jwt.verify(token, env.refreshTokenSecret,  {
    audience: "downbot:refresh"
  });
}
