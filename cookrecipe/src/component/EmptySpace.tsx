import LottieView from "lottie-react-native";
import { Text, View } from "react-native";

type EmptySpaceProps = {
  title?: string;
  message?: string;
  height?: number;
  weight?: number;
};
export default function EmptySpace({
  height,
  weight,
  title = "Nothing here yet!",
  message = "Your recipes will appear here.",
}: EmptySpaceProps) {
  return (
    <View style={{ justifyContent: "center", alignItems: "center" }}>
      <LottieView
        source={require("@/assets/animations/empty-state.json")}
        autoPlay
        loop
        style={{
          width: weight,
          height: height,
        }}
      />
      <Text
        style={{
          fontFamily: "outfit-bold",
          fontSize: 20,
          marginTop: 10,
        }}
      >
        {title}
      </Text>

      <Text
        style={{
          //   alignSelf: "flex-start",

          fontFamily: "outfit",
          fontSize: 14,
          color: "#888",
          marginTop: 5,
        }}
      >
        {message}
      </Text>
    </View>
  );
}
