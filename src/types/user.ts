export type UserRole = "user" | "admin";

export type Gender = "male" | "female" | "prefer_not_to_say";

export type AccountStatus = "PENDING_VERIFICATION" | "ACTIVE" | "SUSPENDED";

export type OnboardingStatus = "INCOMPLETE" | "COMPLETED";

export interface User {
  id: string;
  email: string;
  role: UserRole;
  status: AccountStatus;
  onboardingStatus: OnboardingStatus;
  createdAt: string;
}

export interface UserProfile {
  userId: string;
  fullName: string;
  avatarInitials: string;
  dateOfBirth: string | null;
  gender: Gender | null;
  area: string | null;
  interests: string[];
  introduction: string;
}

export interface AuthSession {
  userId: string;
}

export interface VerificationCode {
  userId: string;
  code: string;
  expiresAt: number;
  attempts: number;
}
