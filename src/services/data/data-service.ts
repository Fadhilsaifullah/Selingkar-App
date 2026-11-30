import type { ActivityCategory, ActivityListing } from "@/types/activity";
import type { AuthSession, User, UserProfile, VerificationCode } from "@/types/user";

export interface DataService {
  listActivityCategories(): Promise<ActivityCategory[]>;
  listActivities(): Promise<ActivityListing[]>;
  findActivityById(activityId: string): Promise<ActivityListing | null>;
  findUserById(userId: string): Promise<User | null>;
  findUserByEmail(email: string): Promise<User | null>;
  listUsers(): Promise<User[]>;
  findProfileByUserId(userId: string): Promise<UserProfile | null>;
  createUserWithProfile(user: User, profile: UserProfile): Promise<void>;
  updateUser(user: User): Promise<void>;
  updateProfile(profile: UserProfile): Promise<void>;
  getSession(): Promise<AuthSession | null>;
  setSession(session: AuthSession): Promise<void>;
  clearSession(): Promise<void>;
  getVerificationCode(userId: string): Promise<VerificationCode | null>;
  saveVerificationCode(code: VerificationCode): Promise<void>;
  clearVerificationCode(userId: string): Promise<void>;
}
