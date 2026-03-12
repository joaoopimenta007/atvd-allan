import { Stack } from "expo-router";
import { AuthProvider } from "../contexts/AuthProvider";

export default function Layout() {
  return (
    <AuthProvider>
      <Stack />
    </AuthProvider>
  );
}