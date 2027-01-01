// import AuthProvider, { useAuth } from "@/content/AuthProvider";
import LoadingDialog from "@/component/LoadingDialog";
import AuthProvider, { useAuth } from "@/content/AuthProvider";
import Colors from "@/services/Colors";
import { Image } from "@/ui/image";
import { useFonts } from "expo-font";
import { SplashScreen, Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";

function RootNavigation() {
  const { loading } = useAuth();

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <LoadingDialog size="large" color={Colors.PRIMARY} />
      </View>
    );
  }

  return (
    <Stack>
      <Stack.Screen name="Landing" options={{ headerShown: false }} />
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />

      <Stack.Screen
        name="(auths)/registerScreen"
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="(auths)/loginScreen"
        options={{ headerShown: false }}
      />
      <Stack.Screen name="(auths)/otpScreen" options={{ headerShown: false }} />

      <Stack.Screen
        name="recipe-by-categories/index"
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="recipe-details/index"
        options={{ headerShown: false }}
      />
    </Stack>
  );
}

export default function RootLayout() {
  const [isAppReady, setIsAppReady] = useState(false);

  const [loaded, error] = useFonts({
    outfit: require("@/assets/fonts/Outfit-Regular.ttf"),
    "outfit-bold": require("@/assets/fonts/Outfit-Bold.ttf"),
  });

  useEffect(() => {
    if (loaded) {
      const timer = setTimeout(() => {
        setIsAppReady(true);
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [loaded, error]);

  useEffect(() => {
    if (isAppReady) {
      SplashScreen.hideAsync();
    }
  }, [isAppReady]);
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />

      {!isAppReady ? (
        <View style={styles.customSplash}>
          <Image
            source={require("@/assets/images/splachScreenCM.png")}
            style={{ width: 200, height: 200 }}
            contentFit="contain"
          />
          <Text style={styles.appName}>cookrecipe</Text>
        </View>
      ) : (
        <AuthProvider>
          <RootNavigation />
        </AuthProvider>
      )}
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  customSplash: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.WHITE,
  },
  appName: {
    fontFamily: "outfit",
    fontSize: 24,
    marginTop: 20,
    // color: Colors.PRIMARY,
  },
});
