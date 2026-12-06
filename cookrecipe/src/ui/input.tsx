import { Feather } from "@expo/vector-icons";
import * as React from "react";
import { StyleSheet, TextInput } from "react-native";
import {
  Input as RNInput,
  InputProps as RNInputProps,
} from "react-native-elements";

import StringMethods from "@/hooks/string-methods";
import Colors from "@/services/Colors";

export type InputProps = RNInputProps & {
  // other props
  isLast?: boolean;
  isPassword?: boolean;
  ref?: React.Ref<typeof RNInput & TextInput>;
};

export function Input({ isLast, isPassword, ...props }: InputProps) {
  const [isFocused, setIsFocused] = React.useState(false);
  const [hideSecureInput, setHideSecureInput] = React.useState<boolean>(
    props.secureTextEntry || isPassword || false,
  );

  const processedErrorMessage =
    typeof props.errorMessage === "string"
      ? StringMethods.capitalize(props.errorMessage)
      : props.errorMessage;

  const handleFocus = React.useCallback(
    (e: any) => {
      if (props.onFocus) props.onFocus(e);
      setIsFocused(true);
    },
    [props.onFocus],
  );

  const handleBlur = React.useCallback(
    (e: any) => {
      if (props.onBlur) props.onBlur(e);
      setIsFocused(false);
    },
    [props.onBlur],
  );

  return (
    <RNInput
      //breaker
      {...props}
      errorMessage={processedErrorMessage}
      secureTextEntry={hideSecureInput}
      rightIcon={
        props.rightIcon || isPassword ? (
          <>
            {props.rightIcon ? (
              props.rightIcon
            ) : (
              <Feather
                onPress={() => setHideSecureInput(!hideSecureInput)}
                name={hideSecureInput ? "eye-off" : "eye"}
                size={20}
                color="#9E9E9E"
                style={{ paddingHorizontal: 8 }}
              />
            )}
          </>
        ) : (
          props.rightIcon
        )
      }
      placeholderTextColor={props.placeholderTextColor || "#737176"}
      selectionColor={
        props.selectionColor || (props.errorMessage ? "#f44336" : Colors.GRAY)
      }
      onFocus={handleFocus}
      onBlur={handleBlur}
      containerStyle={[
        {
          // other default styles
          paddingHorizontal: 0,
        //   marginBottom: isLast ? 0 : 20,
        },
        props.containerStyle,
      ]}
      labelStyle={[
        styles.caption,
        styles.medium,
        {
          // other default styles
          fontWeight: "600",
          color: "#555",
          bottom: 10, 
          fontSize: 14,
        },
        props.labelStyle,
      ]}
      inputStyle={[
        {
          // other default styles
               // 👈 Forces text input to fill the 50px box
          paddingTop: 0,
          height:50,

          paddingBottom: 0,
        },
        props.inputStyle,
      ]}
      style={[
        styles.body,
        {
          // other default styles
          paddingHorizontal: 16,
          color: props.errorMessage
            ? "#f44336"
            : isFocused
              ? Colors.GRAY
              : "#555",
        },
        props.style,
      ]}
      inputContainerStyle={[
        {
          // other default styles
          borderColor: props.errorMessage
            ? "#f44336"
            : isFocused
              ? Colors.PRIMARY
              : "#f2f0f5",
          borderWidth: 1,
          borderRadius: 30,
          maxHeight: props.multiline ? undefined : 50,
        },
        props.inputContainerStyle,
      ]}
      errorStyle={[
        styles.body,
        {
          // other default styles
          color: "#f44336",
          margin: 0,
          // marginTop: 8,
        },
        props.errorStyle,
      ]}
    />
  );
}

const styles = StyleSheet.create({
  caption: {
    fontSize: 12,
    lineHeight: 16,
  },
  medium: {
    fontWeight: "500",
    fontFamily: "outfit",
    
  },
  body: {
    fontSize:18,
    lineHeight: 20,
  },
});
