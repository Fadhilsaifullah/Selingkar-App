import type { LoginValues, RegisterValues } from "@/lib/validation";
import { dataService } from "@/services/data";
import {
  saveRegisteredCredential,
  verifyCredential,
} from "@/services/mock-auth/mock-credential-store";
import type { Gender, User, UserProfile } from "@/types/user";

export interface AuthenticatedAccount {
  user: User;
  profile: UserProfile;
}

export interface OnboardingValues {
  fullName: string;
  dateOfBirth: string;
  gender: Gender;
  area: string;
  interests: string[];
  introduction: string;
}

const INVALID_CREDENTIALS_MESSAGE = "Email or password is incorrect.";
const OTP_LENGTH = 6;
const OTP_TTL_MS = 5 * 60 * 1000;
const OTP_MAX_ATTEMPTS = 5;

async function loadAccount(userId: string): Promise<AuthenticatedAccount | null> {
  const user = await dataService.findUserById(userId);
  if (!user) return null;
  const profile = await dataService.findProfileByUserId(userId);
  if (!profile) return null;
  return { user, profile };
}

export function needsOnboarding(account: AuthenticatedAccount): boolean {
  return account.user.onboardingStatus === "INCOMPLETE";
}

export function needsVerification(account: AuthenticatedAccount): boolean {
  return account.user.status === "PENDING_VERIFICATION";
}

function generateOtp(): string {
  let code = "";
  for (let i = 0; i < OTP_LENGTH; i++) {
    code += Math.floor(Math.random() * 10).toString();
  }
  return code;
}

export async function login({
  email,
  password,
}: LoginValues): Promise<AuthenticatedAccount> {
  const user = await dataService.findUserByEmail(email);
  if (!user || !(await verifyCredential(user.id, password))) {
    throw new Error(INVALID_CREDENTIALS_MESSAGE);
  }

  if (user.status === "SUSPENDED") {
    throw new Error("This account has been suspended. Please contact support.");
  }

  const account = await loadAccount(user.id);
  if (!account) {
    throw new Error("This account could not be loaded. Please try again.");
  }

  await dataService.setSession({ userId: account.user.id });
  return account;
}

export async function register({
  fullName,
  email,
  password,
}: RegisterValues): Promise<AuthenticatedAccount> {
  const normalizedEmail = email.toLowerCase();
  const existing = await dataService.findUserByEmail(normalizedEmail);
  if (existing) {
    throw new Error("An account with this email already exists.");
  }

  const user: User = {
    id: crypto.randomUUID(),
    email: normalizedEmail,
    role: "user",
    status: "PENDING_VERIFICATION",
    onboardingStatus: "INCOMPLETE",
    createdAt: new Date().toISOString(),
  };
  const profile: UserProfile = {
    userId: user.id,
    fullName,
    avatarInitials: fullName.slice(0, 2).toUpperCase(),
    dateOfBirth: null,
    gender: null,
    area: null,
    interests: [],
    introduction: "",
  };

  await dataService.createUserWithProfile(user, profile);
  await saveRegisteredCredential(user.id, password);
  await dataService.setSession({ userId: user.id });

  await sendVerificationCode(user.id);
  return { user, profile };
}

export async function restoreSession(): Promise<AuthenticatedAccount | null> {
  const session = await dataService.getSession();
  if (!session) return null;

  const account = await loadAccount(session.userId);
  if (!account) {
    await dataService.clearSession();
    return null;
  }
  if (account.user.status === "SUSPENDED") {
    await dataService.clearSession();
    return null;
  }
  return account;
}

export async function logout(): Promise<void> {
  await dataService.clearSession();
}

export async function sendVerificationCode(userId: string): Promise<string> {
  const code = generateOtp();
  await dataService.saveVerificationCode({
    userId,
    code,
    expiresAt: Date.now() + OTP_TTL_MS,
    attempts: 0,
  });
  return code;
}

export async function verifyEmail(userId: string, code: string): Promise<AuthenticatedAccount> {
  const stored = await dataService.getVerificationCode(userId);
  if (!stored) {
    throw new Error("No verification code found. Please request a new one.");
  }
  if (Date.now() > stored.expiresAt) {
    await dataService.clearVerificationCode(userId);
    throw new Error("Your verification code has expired. Please request a new one.");
  }
  if (stored.attempts >= OTP_MAX_ATTEMPTS) {
    await dataService.clearVerificationCode(userId);
    throw new Error("Too many attempts. Please request a new code.");
  }

  if (stored.code !== code) {
    await dataService.saveVerificationCode({
      ...stored,
      attempts: stored.attempts + 1,
    });
    throw new Error("Incorrect verification code. Please try again.");
  }

  const user = await dataService.findUserById(userId);
  if (!user) {
    throw new Error("Account not found.");
  }

  const updatedUser: User = { ...user, status: "ACTIVE" };
  await dataService.updateUser(updatedUser);
  await dataService.clearVerificationCode(userId);

  const profile = await dataService.findProfileByUserId(userId);
  if (!profile) {
    throw new Error("Profile not found.");
  }

  return { user: updatedUser, profile };
}

export async function completeOnboarding(
  userId: string,
  values: OnboardingValues,
): Promise<AuthenticatedAccount> {
  const user = await dataService.findUserById(userId);
  if (!user) {
    throw new Error("Account not found.");
  }

  const updatedUser: User = { ...user, onboardingStatus: "COMPLETED" };
  const existingProfile = await dataService.findProfileByUserId(userId);
  const updatedProfile: UserProfile = {
    userId,
    fullName: values.fullName,
    avatarInitials: values.fullName.slice(0, 2).toUpperCase(),
    dateOfBirth: values.dateOfBirth,
    gender: values.gender,
    area: values.area,
    interests: values.interests,
    introduction: values.introduction,
  };

  await dataService.updateUser(updatedUser);
  await dataService.updateProfile(updatedProfile);

  if (existingProfile) {
    return { user: updatedUser, profile: updatedProfile };
  }
  return { user: updatedUser, profile: updatedProfile };
}

export async function sendPasswordResetCode(email: string): Promise<void> {
  const user = await dataService.findUserByEmail(email);
  if (!user) {
    return;
  }
  await sendVerificationCode(user.id);
}

export async function resetPassword(
  email: string,
  code: string,
  newPassword: string,
): Promise<void> {
  const user = await dataService.findUserByEmail(email);
  if (!user) {
    throw new Error("No account found with this email.");
  }

  const stored = await dataService.getVerificationCode(user.id);
  if (!stored) {
    throw new Error("No reset code found. Please request a new one.");
  }
  if (Date.now() > stored.expiresAt) {
    await dataService.clearVerificationCode(user.id);
    throw new Error("Your reset code has expired. Please request a new one.");
  }

  if (stored.code !== code) {
    await dataService.saveVerificationCode({
      ...stored,
      attempts: stored.attempts + 1,
    });
    throw new Error("Incorrect reset code. Please try again.");
  }

  await saveRegisteredCredential(user.id, newPassword);
  await dataService.clearVerificationCode(user.id);
}
