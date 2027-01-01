import { supabase } from "@/lib/supabase";
import GlobalApi from "@/services/GlobalApi";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { makeRedirectUri } from "expo-auth-session";
import * as WebBrowser from "expo-web-browser";
import React, { createContext, useContext, useState } from "react";

export interface AuthContextType {
  user: User | null;
  loading: boolean;
  signUp: (email: string, password: string, name: string) => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  setUser: React.Dispatch<React.SetStateAction<User | null>>;
  signInWithGoogle: () => Promise<void>;
  signUpWithGoogle: () => Promise<void>;
}
WebBrowser.maybeCompleteAuthSession();
export const UserContent = createContext<AuthContextType | null>(null);

const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading] = useState(false);

  const signUp = async (email: string, password: string, name: string) => {
    const profile = {
      userName: name,
      email: email,
      password: password,
    };
    await AsyncStorage.removeItem("access_token");

    const response = await GlobalApi.createUser(profile);
    if (response.data.access_token) {
      await AsyncStorage.setItem("access_token", response.data.access_token);
    }
    setUser(response.data.user);
  };

  const signIn = async (email: string, password: string) => {
    await AsyncStorage.removeItem("access_token");

    const response = await GlobalApi.loginUser({ email, password });
    if (response.data.access_token) {
      await AsyncStorage.setItem("access_token", response.data.access_token);
    }
    setUser(response.data.user);
  };

  const signOut = async () => {
    try {
      await GlobalApi.logoutUser();
    } catch (error) {
      console.log("Logout request failed, clearing local session:", error);
    } finally {
      await AsyncStorage.removeItem("access_token");
      setUser(null);
    }
  };

  const googleAuthentication = async () => {
    try {
      // 1. Create the redirect URL
      const redirectUrl = makeRedirectUri({
        scheme: "recipe",
        path: "auth/callback",
      });

      // 2. Start Google OAuth using Supabase
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: redirectUrl,
          skipBrowserRedirect: true,
        },
      });

      if (error) throw error;

      if (!data.url) {
        throw new Error("Could not start Google authentication");
      }

      // 3. Open Google sign-in page
      const result = await WebBrowser.openAuthSessionAsync(
        data.url,
        redirectUrl,
      );

      if (result.type !== "success") {
        return;
      }

      // 4. Get authorization code
      const callbackUrl = new URL(result.url);
      const code = callbackUrl.searchParams.get("code");

      if (!code) {
        throw new Error("Google authorization code not found");
      }

      // 5. Exchange code for Supabase session
      const { data: sessionData, error: sessionError } =
        await supabase.auth.exchangeCodeForSession(code);

      if (sessionError) throw sessionError;

      const session = sessionData.session;

      if (!session?.access_token) {
        throw new Error("Supabase session not found");
      }

      // 6. Send Supabase token to Spring Boot
      const response = await GlobalApi.googleAuth(session.access_token);

      // 7. Save the authentication token
      // If your backend returns its own access token, use that.
      // Otherwise, retain the Supabase access token.
      const accessToken = response.data.access_token || session.access_token;

      await AsyncStorage.setItem("access_token", accessToken);

      // 8. Update application user
      setUser(response.data.user);

      return response.data.user;
    } catch (error) {
      console.log("Google authentication failed:", error);
      throw error;
    }
  };

  const signInWithGoogle = async () => {
    await googleAuthentication();
  };

  const signUpWithGoogle = async () => {
    await googleAuthentication();
  };

  return (
    <UserContent.Provider
      value={{
        user,
        loading,
        signIn,
        signUp,
        signOut,
        setUser,
        signInWithGoogle,
        signUpWithGoogle,
      }}
    >
      {children}
    </UserContent.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(UserContent);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
};

export default AuthProvider;
