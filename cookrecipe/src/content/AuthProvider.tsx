import { supabase } from "@/lib/supabase";
import { Session, User } from "@supabase/supabase-js";
import { useContext, useEffect, useState } from "react";
import { UserContent } from "./UserContent";

export interface AuthContextType {
  session: Session | null;
  user: User | null;
  loading: boolean;
  signUp: (email: string, password: string, name: string) => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  setUser: React.Dispatch<React.SetStateAction<User | null>>;
}

const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [session, Setsession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initializeSessin = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      Setsession(session);
      setUser(session?.user ?? null);
      setLoading(false);
    };
    initializeSessin();
    // to listen if user is loginor logout
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      // update session
      Setsession(session);
      // update userState
      setUser(session?.user ?? null);
      setLoading(false);
    });
    // to perform clean up so that when project emnouse we does not encounter memory lick

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const signUp = async (email: string, password: string, name: string) => {
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          emailRedirectTo: "recipe://auth/callback",
          full_name: name, // save in superbase
        },
      },
    });
    if (error) {
      throw error;
    }
  };
  const signIn = async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) {
      throw error;
    }
    return { data };
  };
  const signOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      throw error;
    }
  };

  const signInWithGoogle = async () => {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: "recipe://tabs/Home",
      },
    });

    if (error) {
      throw error;
    }
  };

  const verifyOtp = async (
    email: string,
    token: string,
    type: "signup" | "email",
  ) => {
    const { data, error } = await supabase.auth.verifyOtp({
      email,
      token,
      type,
    });

    if (error) throw error;

    return data;
  };
  const resendOtp = async (email: string, flow: "signup" | "login") => {
    if (flow === "signup") {
      const { error } = await supabase.auth.resend({
        type: "signup",
        email,
      });

      if (error) throw error;
      return;
    }

    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        shouldCreateUser: false,
      },
    });

    if (error) throw error;
  };

  return (
    <UserContent.Provider
      value={{
        session,
        user,
        loading,
        signIn,
        signUp,
        signOut,
        setUser,
        verifyOtp,
        resendOtp,
        signInWithGoogle,
      }}
    >
      {children}
    </UserContent.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(UserContent);
  if (!context) {
    throw new Error("useAuth must be used with AuthProvider");
  }
  return context;
};

export default AuthProvider;
