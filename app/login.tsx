import { useRouter } from "expo-router";
import { useState } from "react";
import { Button, TextInput, View } from "react-native";
import { useAuth } from "../hooks/useAuth";

export default function Login() {
  const [name, setName] = useState("");
  const { signIn } = useAuth();
  const router = useRouter();

  async function handleLogin() {
    await signIn(name);
    router.replace("/home" as any);
  }

  return (
    <View>
      <TextInput
        placeholder="Digite seu nome"
        value={name}
        onChangeText={setName}
      />

      <Button title="Entrar" onPress={handleLogin} />
    </View>
  );
}