// import { supabase ,} from "@/lib/supabase";
import Colors from "@/services/Colors";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";

export default function OtpScreen() {
  const router = useRouter();

  const { email, name, flow } = useLocalSearchParams<{
    email: string;
    name: string;
    flow: string;
  }>();

  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);

  // const { verifyOtp, resendOtp } = useAuth();

  // const handleVerify = async () => {
  //   if (!email || !/^\d{8}$/.test(otp)) {
  //     Alert.alert("Invalid OTP", "Enter the complete 8-digit code.");
  //     return;
  //   }

  //   try {
  //     setLoading(true);

  //     await verifyOtp(email, otp, flow === "login" ? "email" : "signup");

  //     const {
  //       data: { session },
  //       error: sessionError,
  //     } = await supabase.auth.getSession();

  //     if (sessionError) throw sessionError;

  //     if (!session?.access_token) {
  //       throw new Error("Authentication session not found.");
  //     }

  //     if (flow === "signup") {
  //       if (!name) {
  //         throw new Error("Username is missing.");
  //       }
  //       const profile = {
  //         userName: name,
  //         email: email,
  //       };

  //       const response = await GlobalApi.createUser(profile);

  //       console.log("Java backend connected:", response.status, response.data);
  //     }
  //     Alert.alert(
  //       "Success",
  //       flow === "signup"
  //         ? "Account created successfully!"
  //         : "Login successful!",
  //     );

  //     router.replace("/(tabs)/Home");
  //   } catch (error: any) {
  //     console.log(
  //       "Verification or backend error:",
  //       error.response?.data || error.message,
  //     );

  //     Alert.alert(
  //       "Error",
  //       error.response?.data?.message ||
  //         error.message ||
  //         "Unable to verify your email or save your profile.",
  //     );
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  // const handleResend = async () => {
  //   if (!email) {
  //     Alert.alert("Error", "Email address is missing.");
  //     return;
  //   }

  //   try {
  //     setResending(true);

  //     await resendOtp(email, flow === "login" ? "login" : "signup");

  //     setOtp("");
  //     Alert.alert("Success", "A new OTP has been sent to your email.");
  //   } catch (error: any) {
  //     Alert.alert(
  //       "Resend failed",
  //       error?.message || "Unable to resend the OTP.",
  //     );
  //   } finally {
  //     setResending(false);
  //   }
  // };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Verify your email</Text>

      <Text style={styles.subtitle}>
        Enter the 8-digit code sent to {email || "your email address"}.
      </Text>

      <TextInput
        style={styles.input}
        placeholder="00000000"
        keyboardType="number-pad"
        autoComplete="one-time-code"
        maxLength={8}
        value={otp}
        onChangeText={(value) => setOtp(value.replace(/\D/g, "").slice(0, 8))}
      />

      <TouchableOpacity
        style={styles.button}
        // onPress={handleVerify}
        disabled={loading || resending}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>Verify OTP</Text>
        )}
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.resendButton}
        // onPress={handleResend}
        disabled={loading || resending}
      >
        <Text style={styles.resendText}>
          {resending ? "Sending..." : "Didn't receive a code? Resend"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 25,
    backgroundColor: Colors.WHITE,
  },
  title: {
    fontSize: 26,
    fontFamily: "outfit-bold",
    textAlign: "center",
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 15,
    textAlign: "center",
    marginBottom: 25,
    fontFamily: "outfit",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 12,
    padding: 16,
    textAlign: "center",
    fontSize: 22,
    letterSpacing: 5,
    marginBottom: 20,
  },
  button: {
    backgroundColor: Colors.PRIMARY,
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  resendButton: {
    padding: 20,
    alignItems: "center",
  },
  resendText: {
    color: Colors.PRIMARY,
    fontSize: 14,
  },
});
