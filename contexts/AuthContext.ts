import { createContext } from "react";

type AuthContextType = {
  user: string | null;
  signIn: (name: string) => void;
  signOut: () => void;
};

export const AuthContext = createContext({} as AuthContextType);