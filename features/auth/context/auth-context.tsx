import { UserEntityType } from "@/features/profiles/types";
import { useRouter } from "expo-router";
import {
  createContext,
  PropsWithChildren,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { Alert } from "react-native";
import { loadUserAction } from "../actions/load-user";
import { signInAction } from "../actions/sign-in";
import { signOutAction } from "../actions/sign-out";
import { signUpAction } from "../actions/sign-up";
import { LoginEntityType, RegisterEntityType } from "../schema";

export type AuthContextType = {
  isLoggedIn: boolean;
  user?: UserEntityType;
  login: (data: LoginEntityType) => Promise<void>;
  register: (data: RegisterEntityType) => Promise<void>;
  signOut: () => Promise<void>;
  loadUser: () => Promise<void>;
  updateUser: (data: UserEntityType) => Promise<void>;
};

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: PropsWithChildren) => {
  const router = useRouter();

  const [user, setUser] = useState<UserEntityType | undefined>();

  const login = async (data: LoginEntityType): Promise<void> => {
    const response = await signInAction(data);

    if (response.success) {
      setUser(response.data);
      router.replace("/home");
    } else {
      Alert.alert("Sign In Failed", response.message);
    }
  };

  const register = async (data: RegisterEntityType): Promise<void> => {
    const response = await signUpAction(data);

    if (response.success) {
      setUser(response.data);
      router.replace("/home");
    } else {
      Alert.alert("Sign Up Failed", response.message);
    }
  };

  const signOut = async () => {
    await signOutAction();
    setUser(undefined);
    router.replace("/welcome");
  };

  const loadUser = useCallback(async () => {
    const response = await loadUserAction();

    if (response.success) {
      setUser(response.data);
      router.replace("/home");
    } else {
      setUser(undefined);
      router.replace("/welcome");
    }
  }, [router]);

  const updateUser = async (data: UserEntityType) => {
    setUser(data);
  };

  useEffect(() => {
    loadUser();
  }, [loadUser, router]);

  return (
    <AuthContext.Provider
      value={{
        isLoggedIn: !!user,
        user,
        login,
        register,
        signOut,
        loadUser,
        updateUser,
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
