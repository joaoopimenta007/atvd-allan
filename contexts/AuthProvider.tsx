import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";

export function AuthProvider({ children }: any) {
  const [user, setUser] = useState<string | null>(null);

  useEffect(() => {
    async function loadUser() {
      const storedUser = await AsyncStorage.getItem("user");

      if (storedUser) {
        setUser(storedUser);
      }
    }

    loadUser();
  }, []);

  async function signIn(name: string) {
    setUser(name);
    await AsyncStorage.setItem("user", name);
  }

  async function signOut() {
    setUser(null);
    await AsyncStorage.removeItem("user");
  }

  return (
    <AuthContext.Provider value={{ user, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}