import { useEffect, useMemo, useState, type ReactNode } from "react";

import { AuthContext, type AuthContextValue } from "@/context/auth-context";
import type { LoginValues, ProfileEditValues, RegisterValues } from "@/lib/validation";
import * as authService from "@/services/auth-service";
import { dataService } from "@/services/data";
import type {
  AuthenticatedAccount,
  OnboardingValues,
} from "@/services/auth-service";
import type { UserProfile } from "@/types/user";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [account, setAccount] = useState<AuthenticatedAccount | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isActive = true;

    authService
      .restoreSession()
      .then((restored) => {
        if (isActive) setAccount(restored);
      })
      .catch(() => {
        if (isActive) setAccount(null);
      })
      .finally(() => {
        if (isActive) setIsLoading(false);
      });

    return () => {
      isActive = false;
    };
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      account,
      isLoading,
      login: async (values: LoginValues) => {
        const signedIn = await authService.login(values);
        setAccount(signedIn);
        return signedIn;
      },
      register: async (values: RegisterValues) => {
        const created = await authService.register(values);
        setAccount(created);
        return created;
      },
      logout: async () => {
        await authService.logout();
        setAccount(null);
      },
      verifyEmail: async (code: string) => {
        if (!account) throw new Error("Not signed in.");
        const verified = await authService.verifyEmail(account.user.id, code);
        setAccount(verified);
        return verified;
      },
      resendVerificationCode: async () => {
        if (!account) throw new Error("Not signed in.");
        return authService.sendVerificationCode(account.user.id);
      },
      completeOnboarding: async (values: OnboardingValues) => {
        if (!account) throw new Error("Not signed in.");
        const updated = await authService.completeOnboarding(
          account.user.id,
          values,
        );
        setAccount(updated);
        return updated;
      },
      saveProfileEdit: async (values: ProfileEditValues) => {
        if (!account) throw new Error("Not signed in.");
        const updatedProfile: UserProfile = {
          ...account.profile,
          fullName: values.fullName,
          area: values.area,
          introduction: values.introduction,
          avatarInitials: values.avatarInitials.toUpperCase(),
        };
        await dataService.updateProfile(updatedProfile);
        const refreshed: AuthenticatedAccount = {
          user: account.user,
          profile: updatedProfile,
        };
        setAccount(refreshed);
        return refreshed;
      },
      refreshAccount: async () => {
        if (!account) return;
        const refreshed = await authService.restoreSession();
        setAccount(refreshed);
      },
      sendPasswordReset: async (email: string) => {
        await authService.sendPasswordResetCode(email);
      },
      resetPassword: async (
        email: string,
        code: string,
        newPassword: string,
      ) => {
        await authService.resetPassword(email, code, newPassword);
      },
    }),
    [account, isLoading],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
