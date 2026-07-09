import jwt, { JwtPayload } from "jsonwebtoken";

function getSecret() {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error("JWT_SECRET missing — check .env loading");
  }

  return secret;
}

export function generateToken(userId: string) {
  return jwt.sign({ userId }, getSecret(), {
    expiresIn: "7d",
  });
}

export function verifyToken(token: string): JwtPayload {
  return jwt.verify(token, getSecret()) as JwtPayload;
}