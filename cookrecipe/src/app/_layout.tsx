import LoadingDialog from "@/component/LoadingDialog";
import AuthProvider, { useAuth } from "@/content/AuthProvider";
import Colors from "@/services/Colors";
import { Image } from "@/ui/image";
import { useFonts } from "expo-font";
import { SplashScreen, Stack, useRouter, useSegments } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";

function RootNavigation() {
  const { loading, session } = useAuth();
  const router = useRouter();
  const segments = useSegments();

  useEffect(() => {
    if (loading) return;

    const inAuths = segments[0] === "(auths)";
    const onLanding = segments[0] === "Landing";
    const inTabs = segments[0] === "(tabs)";
    const inRecipeCategories = segments[0] === "recipe-by-categories";
    const recipeDetails = segments[0] === "recipe-details";
    const video = segments[0] === "video-recipe";

    // Do not redirect while the user is signing up,
    // logging in, or verifying an OTP.
    if (inAuths) return;

    const isVerified = Boolean(session?.user?.email_confirmed_at);

    if (isVerified) {
      if (!inTabs && !inRecipeCategories && !recipeDetails && !video) {
        router.replace("/(tabs)/Home");
      }
    } else {
      if (!onLanding) {
        router.replace("/Landing");
      }
    }
  }, [loading, session, segments, router]);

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
        options={{
          headerShown: false,
        }}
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
