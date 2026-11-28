import React, { ComponentProps } from "react";
import { StyleSheet } from "react-native";
import { Text } from "react-native-paper";
import MaterialIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { Level } from "../types/Sign";

type MaterialIconName = ComponentProps<typeof MaterialIcons>["name"];

interface StreamHeadingProps {
  stream: Pick<Level, "icon" | "name">;
}

export default function StreamHeading({ stream }: StreamHeadingProps) {
  const style = StyleSheet.create({
    heading: {
      textAlign: "center",
      marginTop: 20,
      fontSize: 18,
    },
  });
  return (
    <Text style={style.heading}>
      {stream.icon && (
        <MaterialIcons
          name={stream.icon as MaterialIconName}
          size={20}
          color="black"
        />
      )}{" "}
      {stream.name}
    </Text>
  );
}
