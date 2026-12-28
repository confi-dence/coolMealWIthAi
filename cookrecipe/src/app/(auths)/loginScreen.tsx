import { ImageIconPack } from "@/assets/images";
import Button from "@/component/Button";
import { useAuth } from "@/content/AuthProvider";
import { supabase } from "@/lib/supabase";
import Colors from "@/services/Colors";
import GlobalApi from "@/services/GlobalApi";
import { Image } from "@/ui/image";
import { Input } from "@/ui/input";
import { useRouter } from "expo-router";
import { useState } from "react";

import { Controller, useForm } from "react-hook-form";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const loginRegister = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  //   const { control, watch, checkPasswordConditions, onSubmit, handleSubmit, errors, isRegistering } = useSignUp();
  const { control, handleSubmit, watch } = useForm();

  const password = watch("password");
  const email = watch("email");
  const isEnabled = Boolean(email?.trim() && password?.trim());
  const { signIn, signInWithGoogle } = useAuth();
  const [googleLoading, setGoogleLoading] = useState(false);

  const OnSubmit = async (data: any) => {
    try {
      setLoading(true);

      await signIn(data.email, data.password);

      const profile = await GlobalApi.loginUser();

      console.log("User profile:", profile.data);

      router.push({
        pathname: "/(tabs)/Home",
        params: {
          recipeData: JSON.stringify(data.id),
        },
      });

      console.log("Success! Submitted Data:", data.id);
    } catch (error: any) {
      console.log("Login error:", error);

      const message = error?.message || "";

      if (
        message.includes("Network request failed") ||
        message.includes("fetch failed") ||
        message.includes("UnknownHostException") ||
        message.includes("Failed to fetch")
      ) {
        Alert.alert(
          "Connection Error",
          "Unable to connect. Please check your internet connection and try again.",
        );
      } else {
        Alert.alert("Login Failed", "Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      setGoogleLoading(true);
      await signInWithGoogle();

      const { data: sessionData } = await supabase.auth.getSession();
      if (sessionData.session) {
        await GlobalApi.loginUser();
        router.replace("/(tabs)/Home");
      }
    } catch (error: any) {
      console.log("Login error:", error);
      const message = error?.message || "";

      if (
        message.includes("Network request failed") ||
        message.includes("fetch failed") ||
        message.includes("UnknownHostException") ||
        message.includes("Failed to fetch")
      ) {
        Alert.alert(
          "Connection Error",
          "Unable to connect. Please check your internet connection and try again.",
        );
      } else {
        Alert.alert("Login Failed", "Something went wrong. Please try again.");
      }
    } finally {
      setGoogleLoading(false);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.WHITE }}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          style={styles.container}
          contentContainerStyle={{
            flexGrow: 1,
            justifyContent: "center",
          }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Register maually */}
          <View style={{ gap: 15 }}>
            <Text
              style={{
                fontSize: 24,
                marginBottom: 25,
                fontFamily: "outfit-bold",
                alignSelf: "center",
              }}
            >
              Sign In
            </Text>

            {/* email */}
            <Controller
              name="email"
              control={control}
              render={({ field: { onChange, value } }) => (
                <Input
                  keyboardType="email-address"
                  // errorMessage={errors?.email?.message as string}
                  autoCapitalize="none"
                  autoComplete="email"
                  label="Email Address"
                  placeholder="Enter your email"
                  value={value}
                  onChangeText={onChange}
                />
              )}
            />
            {/* password */}
            <View>
              <Controller
                name="password"
                control={control}
                render={({ field: { onChange, value } }) => (
                  <Input
                    isPassword
                    secureTextEntry
                    label="Password"
                    placeholder="Enter your password"
                    value={value}
                    //   errorMessage={errors?.password?.message as string}
                    onChangeText={onChange}
                  />
                )}
              />
              <TouchableOpacity
                onPress={() => {
                  Alert.alert(
                    "Coming Soon",
                    "Sorry, the password reset feature is not available yet.",
                  );
                }}
              >
                <Text style={[styles.footer, { textAlign: "right" }]}>
                  forget password
                </Text>
              </TouchableOpacity>
            </View>

            <Button
              onPress={handleSubmit(OnSubmit)}
              //  onPress={async () => signIn('recipe://callback')}
              // onPress={()=> router.replace("/(auths)/loginRegister") }
              label={"Sign In"}
              // icon={"sparkles"}
              loading={loading}
              disabled={!isEnabled || loading}
            />
          </View>
          {/* Register with goggle */}
          <View style={{ alignItems: "center", gap: 10, marginTop: 10 }}>
            <Text style={{ fontFamily: "outfit" }}>OR</Text>
            <TouchableOpacity
              onPress={handleGoogleSignIn}
              disabled={googleLoading}
              style={[
                styles.googleContainer,
                googleLoading && { opacity: 0.6 },
              ]}
            >
              <Image
                source={ImageIconPack.google}
                style={{ height: 30, width: 30 }}
              />
              <Text style={{ fontFamily: "outfit-bold", fontSize: 18 }}>
                {googleLoading ? "Signing in..." : "Sign in with Google"}
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
        <TouchableOpacity
          onPress={() => router.replace("/(auths)/registerScreen")}
        >
          <Text style={[styles.footer, { textAlign: "center" }]}>
            don't have an account? Sign Up
          </Text>
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    // flex:1 ,
    // justifyContent:"center",
    paddingHorizontal: 30,
    gap: 15,
    backgroundColor: Colors.WHITE,
  },
  button: {
    backgroundColor: Colors.PRIMARY,
    padding: 15,
    borderRadius: 15,
    marginTop: 20,
  },
  footer: {
    color: Colors.PRIMARY,
    backgroundColor: Colors.WHITE,
  },
  googleContainer: {
    borderWidth: 1,
    flexDirection: "row",
    width: "100%",
    borderColor: Colors.PRIMARY,
    borderRadius: 10,
    gap: 10,
    padding: 10,
    justifyContent: "center",
  },
});

export default loginRegister;
