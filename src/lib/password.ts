/**
 * Password Hashing Utilities (Node.js built-in crypto.scrypt)
 * -----------------------------------------------------------
 * Uses per-user random salts and constant-time comparison to avoid
 * native binary dependencies while meeting industry security standards.
 */

import { randomBytes, scrypt as scryptCallback, timingSafeEqual } from "crypto";
import { promisify } from "util";

const scryptAsync = promisify(scryptCallback);
const KEY_LENGTH = 64;
const SALT_BYTES = 16;

export interface HashedPassword {
  hash: string;
  salt: string;
}

export async function hashPassword(password: string): Promise<HashedPassword> {
  const salt = randomBytes(SALT_BYTES).toString("hex");
  const derivedKey = (await scryptAsync(password, salt, KEY_LENGTH)) as Buffer;
  return {
    salt,
    hash: derivedKey.toString("hex"),
  };
}

export async function verifyPassword(
  password: string,
  salt: string,
  expectedHashHex: string
): Promise<boolean> {
  if (!password || !salt || !expectedHashHex) return false;
  try {
    const derivedKey = (await scryptAsync(password, salt, KEY_LENGTH)) as Buffer;
    const expectedBuffer = Buffer.from(expectedHashHex, "hex");
    if (derivedKey.length !== expectedBuffer.length) return false;
    return timingSafeEqual(derivedKey, expectedBuffer);
  } catch {
    return false;
  }
}
