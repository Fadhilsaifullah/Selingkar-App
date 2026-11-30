import {
  ACTIVITY_CATEGORIES,
  SEED_ACTIVITIES,
  SEED_PROFILES,
  SEED_USERS,
} from "@/data/seed";
import type { DataService } from "@/services/data/data-service";
import { readJson, removeKey, writeJson } from "@/services/storage/local-storage";
import type { ActivityCategory, ActivityListing } from "@/types/activity";
import type { AuthSession, User, UserProfile, VerificationCode } from "@/types/user";

const STORAGE_KEYS = {
  users: "selingkar.users",
  profiles: "selingkar.profiles",
  session: "selingkar.session",
  verificationCodes: "selingkar.verification-codes",
} as const;

function readUsers(): User[] {
  const raw = readJson<unknown[]>(STORAGE_KEYS.users, SEED_USERS);
  return raw.map(migrateUser);
}

function readProfiles(): UserProfile[] {
  const raw = readJson<unknown[]>(STORAGE_KEYS.profiles, SEED_PROFILES);
  return raw.map(migrateProfile);
}

function migrateUser(entry: unknown): User {
  const record = entry as Record<string, unknown>;
  if ("status" in record && "onboardingStatus" in record) {
    return record as unknown as User;
  }
  const isActive = record.isActive !== false;
  return {
    id: record.id as string,
    email: record.email as string,
    role: record.role as User["role"],
    status: isActive ? "ACTIVE" : "SUSPENDED",
    onboardingStatus: "COMPLETED",
    createdAt: record.createdAt as string,
  };
}

function migrateProfile(entry: unknown): UserProfile {
  const record = entry as Record<string, unknown>;
  if ("avatarInitials" in record || "dateOfBirth" in record) {
    return record as unknown as UserProfile;
  }
  return {
    userId: record.userId as string,
    fullName: record.fullName as string,
    avatarInitials: (record.fullName as string).slice(0, 2).toUpperCase(),
    dateOfBirth: null,
    gender: (record.gender as UserProfile["gender"]) ?? null,
    area: (record.area as string | null) ?? null,
    interests: (record.interests as string[]) ?? [],
    introduction: (record.introduction as string) ?? "",
  };
}

function readVerificationCodes(): VerificationCode[] {
  return readJson<VerificationCode[]>(STORAGE_KEYS.verificationCodes, []);
}

export const localStorageDataService: DataService = {
  async listActivityCategories(): Promise<ActivityCategory[]> {
    return ACTIVITY_CATEGORIES;
  },

  async listActivities(): Promise<ActivityListing[]> {
    return SEED_ACTIVITIES;
  },

  async findActivityById(activityId) {
    return SEED_ACTIVITIES.find((activity) => activity.id === activityId) ?? null;
  },

  async findUserById(userId) {
    return readUsers().find((user) => user.id === userId) ?? null;
  },

  async findUserByEmail(email) {
    const normalized = email.toLowerCase();
    return (
      readUsers().find((user) => user.email.toLowerCase() === normalized) ??
      null
    );
  },

  async listUsers() {
    return readUsers();
  },

  async findProfileByUserId(userId) {
    return readProfiles().find((profile) => profile.userId === userId) ?? null;
  },

  async createUserWithProfile(user, profile) {
    writeJson(STORAGE_KEYS.users, [...readUsers(), user]);
    writeJson(STORAGE_KEYS.profiles, [...readProfiles(), profile]);
  },

  async updateUser(user) {
    const users = readUsers();
    const index = users.findIndex((entry) => entry.id === user.id);
    if (index === -1) return;
    users[index] = user;
    writeJson(STORAGE_KEYS.users, users);
  },

  async updateProfile(profile) {
    const profiles = readProfiles();
    const index = profiles.findIndex((entry) => entry.userId === profile.userId);
    if (index === -1) {
      writeJson(STORAGE_KEYS.profiles, [...profiles, profile]);
      return;
    }
    profiles[index] = profile;
    writeJson(STORAGE_KEYS.profiles, profiles);
  },

  async getSession() {
    return readJson<AuthSession | null>(STORAGE_KEYS.session, null);
  },

  async setSession(session) {
    writeJson(STORAGE_KEYS.session, session);
  },

  async clearSession() {
    removeKey(STORAGE_KEYS.session);
  },

  async getVerificationCode(userId) {
    return readVerificationCodes().find((entry) => entry.userId === userId) ?? null;
  },

  async saveVerificationCode(code) {
    const codes = readVerificationCodes().filter((entry) => entry.userId !== code.userId);
    writeJson(STORAGE_KEYS.verificationCodes, [...codes, code]);
  },

  async clearVerificationCode(userId) {
    writeJson(
      STORAGE_KEYS.verificationCodes,
      readVerificationCodes().filter((entry) => entry.userId !== userId),
    );
  },
};
