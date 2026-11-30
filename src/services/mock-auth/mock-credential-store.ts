// Prototype-only credential store. Replace this module with a real authentication provider.
import { DEMO_CREDENTIALS } from "@/data/seed";
import {
  createPasswordDigest,
  verifyPassword,
  type PasswordDigest,
} from "@/services/mock-auth/password-hash";
import { readJson, writeJson } from "@/services/storage/local-storage";

const STORAGE_KEY = "selingkar.mock-credentials";

interface StoredCredential extends PasswordDigest {
  userId: string;
}

function readStoredCredentials(): StoredCredential[] {
  return readJson<StoredCredential[]>(STORAGE_KEY, []);
}

export async function saveRegisteredCredential(
  userId: string,
  password: string,
): Promise<void> {
  const digest = await createPasswordDigest(password);
  const others = readStoredCredentials().filter((entry) => entry.userId !== userId);
  writeJson(STORAGE_KEY, [...others, { userId, ...digest }]);
}

export async function verifyCredential(
  userId: string,
  password: string,
): Promise<boolean> {
  const demo = DEMO_CREDENTIALS.find((entry) => entry.userId === userId);
  if (demo) {
    return demo.password === password;
  }

  const stored = readStoredCredentials().find((entry) => entry.userId === userId);
  if (!stored) {
    return false;
  }
  return verifyPassword(password, stored);
}
