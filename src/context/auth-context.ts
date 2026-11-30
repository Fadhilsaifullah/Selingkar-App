import { createContext } from "react";

import type { LoginValues, ProfileEditValues, RegisterValues } from "@/lib/validation";
import type {
  AuthenticatedAccount,
  OnboardingValues,
} from "@/services/auth-service";

export interface AuthContextValue {
  account: AuthenticatedAccount | null;
  isLoading: boolean;
  login: (values: LoginValues) => Promise<AuthenticatedAccount>;
  register: (values: RegisterValues) => Promise<AuthenticatedAccount>;
  logout: () => Promise<void>;
  verifyEmail: (code: string) => Promise<AuthenticatedAccount>;
  resendVerificationCode: () => Promise<string>;
  completeOnboarding: (values: OnboardingValues) => Promise<AuthenticatedAccount>;
  saveProfileEdit: (values: ProfileEditValues) => Promise<AuthenticatedAccount>;
  refreshAccount: () => Promise<void>;
  sendPasswordReset: (email: string) => Promise<void>;
  resetPassword: (email: string, code: string, newPassword: string) => Promise<void>;
}

export const AuthContext = createContext<AuthContextValue | undefined>(
  undefined,
);
