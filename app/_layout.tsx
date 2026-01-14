import { Stack } from "expo-router";

export default function RootLayout() {
  return (
  <Stack>
    <Stack.Screen
      name="index"
      options={{
        title: "welcome to brazil",
        headerTitleAlign: "center",
        headerStyle: {
          backgroundColor: "lightblue",
        },
        headerTitleStyle: {
          color: "blue",
        },
      }}
    />

    <Stack.Screen
      name="signin"
      options={{
        title: "sign in sau",
        headerBackButtonDisplayMode: "minimal",
        headerShown: true,
      }}
    />

    <Stack.Screen
      name="signup"
      options={{}}
    />
  </Stack>
);
}
