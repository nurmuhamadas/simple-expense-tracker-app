import { Response } from "@/types/common";
import { UserDataType } from "@/types/data";
import { supabase } from "@/utils/supabase";
import { Session } from "@supabase/supabase-js";
import { useRouter } from "expo-router";
import {
  createContext,
  PropsWithChildren,
  useContext,
  useEffect,
  useState,
} from "react";

export type AuthContextType = {
  session: Session | null | undefined;
  user: UserDataType | null;
  login: (email: string, password: string) => Promise<Response<null>>;
  register: (
    email: string,
    password: string,
    name: string
  ) => Promise<Response<null>>;
  updateUserData: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: PropsWithChildren) => {
  const router = useRouter();

  const [user, setUser] = useState<UserDataType | null>(null);
  const [session, setSession] = useState<Session | null | undefined>(undefined);

  const login = async (
    email: string,
    password: string
  ): Promise<Response<null>> => {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email,
        password: password,
      });

      if (error) {
        return { success: false, message: error.message };
      }

      setSession(data.session);

      return { success: true, data: null };
    } catch (error) {
      console.log("Login error: ", error);
      return { success: false, message: "Something went wrong" };
    }
  };

  const register = async (
    email: string,
    password: string,
    name: string
  ): Promise<Response<null>> => {
    try {
      const { data, error } = await supabase.auth.signUp({
        email: email,
        password: password,
      });

      if (error) {
        return { success: false, message: error.message };
      }

      await supabase.from("users").insert({
        id: data.user?.id,
        name,
        email,
      });

      setSession(data.session);

      return { success: true, data: null };
    } catch (error) {
      console.log("Register Error", error);
      return { success: false, message: "Something went wrong" };
    }
  };

  const updateUserData = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      console.log("Unauthenticated user");
      return;
    }

    const { data, error } = await supabase
      .from("users")
      .select("*")
      .eq("id", user.id);

    if (error) {
      console.log("Error fetching user data: ", error);
    }

    setUser(data?.[0] ?? null);
  };

  useEffect(() => {
    supabase.auth
      .getSession()
      .then(({ data }) => {
        setSession(data.session);
      })
      .catch((error) => {
        console.log("Error getting session", error);
      });
    const { data } = supabase.auth.onAuthStateChange((_event, _session) => {
      setSession(_session);
      if (_session) {
        updateUserData();
        router.replace("/home");
      } else {
        router.replace("/welcome");
      }
    });

    return () => {
      data.subscription.unsubscribe();
    };
  }, [router]);

  return (
    <AuthContext.Provider
      value={{
        user,
        session,
        login,
        register,
        updateUserData,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within a AuthProvider");
  }

  return context;
};
