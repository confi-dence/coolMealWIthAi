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

const registerScreen = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  //   const { control, watch, checkPasswordConditions, onSubmit, handleSubmit, errors, isRegistering } = useSignUp();
  const { control, handleSubmit, watch } = useForm();

  const password = watch("password");
  const repassword = watch("Repassword");
  const passwordsMatch = password === repassword;

  const name = watch("name");
  const email = watch("email");

  const [googleLoading, setGoogleLoading] = useState(false);

  const isEnabled = Boolean(
    name?.trim() && email?.trim() && password?.trim() && repassword?.trim(),
  );
  const { signUp, signUpWithGoogle } = useAuth();

  const OnSubmit = async (data: any) => {
    const cleanName = data.name?.trim();
    const cleanEmail = data.email?.trim().toLowerCase();

    // Check if passwords match
    if (data.password !== data.Repassword) {
      Alert.alert("Error", "Passwords do not match!");
      return;
    }
    const gmailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
    if (!cleanEmail || !gmailRegex.test(cleanEmail)) {
      Alert.alert("Invalid Email", "Please enter a valid email address.");
      return;
    }

    try {
      setLoading(true);
      await signUp(cleanEmail, data.password, cleanName);
      // remove when you wnat to use otp
      const {
        data: { session },
        error: sessionError,
      } = await supabase.auth.getSession();

      if (sessionError) throw sessionError;

      if (!session?.access_token) {
        throw new Error("Supabase authentication session not found.");
      }

      const profile = {
        userName: cleanName,
        email: cleanEmail,
      };

      const response = await GlobalApi.createUser(profile);
      console.log("signup request", response);

      console.log("Backend user created:", response.data);

      // 4. Navigate to Home
      router.replace("/(tabs)/Home");

      // for otp

      // if (response?.error) {
      //   throw response.error;
      // }

      // router.push({
      //   pathname: "/(auths)/otpScreen",
      //   params: {
      //     email: cleanEmail,
      //     name: cleanName,
      //     flow: "signup",
      //   },
      // });
    } catch (error: any) {
      console.log("Signup error:", error);

      const message = error?.message || "";
      const lowerMessage = message.toLowerCase();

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
        return;
      } else if (lowerMessage.includes("password")) {
        Alert.alert(
          "Signup failed",
          "Password must include at least 8 characters, a number, an uppercase letter, and a special character.",
        );
        return;
      } else if (lowerMessage.includes("already registered")) {
        Alert.alert(
          "Signup failed",
          "This email address already has an account. Please log in instead.",
        );
        return;
      }

      Alert.alert(
        "Signup failed",
        "Unable to create your account. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignUp = async () => {
    try {
      setGoogleLoading(true);

      await signUpWithGoogle();

      const {
        data: { user },
        error,
      } = await supabase.auth.getUser();

      if (error) throw error;

      if (!user) throw new Error("Google user not found");

      const profile = {
        userName: user.user_metadata.full_name,
        email: user.email,
        picture: user.user_metadata.avatar_url,
      };

      let result = await GlobalApi.createUser(profile);
      console.log(result.data);

      router.replace("/(tabs)/Home");
    } catch (error: any) {
      console.log("Signup error:", error);

      const message = error?.message || "";
      const lowerMessage = message.toLowerCase();
      if (
        lowerMessage.includes("Network request failed") ||
        lowerMessage.includes("fetch failed") ||
        lowerMessage.includes("UnknownHostException") ||
        lowerMessage.includes("Failed to fetch")
      ) {
        Alert.alert(
          "Connection Error",
          "Unable to connect. Please check your internet connection and try again.",
        );
      } else if (message.includes("Request failed with status code 500")) {
        Alert.alert(
          "Signup failed",
          "This email address already has an account. Please log-in instead.",
        );
        return;
      } else {
        Alert.alert("SignUp Failed", "Something went wrong. Please try again.");
      }
    } finally {
      setGoogleLoading(false);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.WHITE }}>
      <KeyboardAvoidingView
        style={{ flex: 1, backgroundColor: Colors.WHITE }}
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
              Create an account
            </Text>
            {/* name */}
            <Controller
              name="name"
              control={control}
              render={({ field: { onChange, value } }) => (
                <Input
                  keyboardType="default"
                  // errorMessage={errors?.email?.message as string}
                  autoCapitalize="none"
                  autoComplete="email"
                  label="Name"
                  placeholder="Enter your name"
                  value={value}
                  onChangeText={onChange}
                />
              )}
            />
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
                  placeholder="example@gmail.com"
                  value={value}
                  onChangeText={onChange}
                />
              )}
            />
            {/* password */}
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
            {/* REpassword */}
            <Controller
              name="Repassword"
              control={control}
              render={({ field: { onChange, value } }) => (
                <Input
                  isPassword
                  secureTextEntry
                  label="Repassword"
                  placeholder="Re-enter your password"
                  value={value}
                  //   errorMessage={errors?.password?.message as string}
                  onChangeText={onChange}
                />
              )}
            />

            <Button
              onPress={handleSubmit(OnSubmit)}
              label={"Sign Up"}
              // icon={"sparkles"}
              loading={loading}
              disabled={!isEnabled || loading}
            />
          </View>
          {/* Register with goggle */}
          <View style={{ alignItems: "center", gap: 10, marginTop: 10 }}>
            <Text style={{ fontFamily: "outfit" }}>OR</Text>
            <TouchableOpacity
              onPress={handleGoogleSignUp}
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
                {googleLoading ? "Signing un..." : "Sign up with Google"}
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
        <TouchableOpacity
          onPress={() => router.replace("/(auths)/loginScreen")}
        >
          <Text style={styles.footer}>Already have an account? Sign in</Text>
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
  },
  button: {
    backgroundColor: Colors.PRIMARY,
    padding: 15,
    borderRadius: 15,
    marginTop: 20,
  },
  footer: {
    textAlign: "center",
    color: Colors.PRIMARY,
    backgroundColor: Colors.WHITE,
    fontFamily: "outfit",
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

export default registerScreen;
