import { useRouter } from "expo-router";
import { Button, Text, View } from "react-native";
import { useAuth } from "../hooks/useAuth";

export default function Home() {
  const { user, signOut } = useAuth();
  const router = useRouter();

  async function handleLogout() {
    await signOut();
    router.replace("/login" as any);
  }

  return (
    <View>
      <Text>Olá, {user}</Text>

      <Button
        title="Logout"
        onPress={handleLogout}
      />
    </View>
  );
}