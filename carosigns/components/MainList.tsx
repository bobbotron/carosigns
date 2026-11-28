import React, { Fragment } from "react";
import { View, StyleSheet } from "react-native";
import { Button } from "react-native-paper";
import StreamHeading from "./StreamHeading";
import { Level } from "../types/Sign";

interface MainListProps {
  levels: Level[];
  levelListener: (level: Level) => void;
}

export default function MainList({ levels, levelListener }: MainListProps) {
  const styles = StyleSheet.create({
    container: {},
    button: {
      marginTop: 10,
      marginBottom: 0,
    },
    workingButton: {
      marginTop: 10,
      marginBottom: 0,
      backgroundColor: "rgb(80, 140, 200)",
    },
    buttonLabel: {
      fontSize: 18,
    },
    paragraph: {},
    logo: {
      marginTop: 20,
      height: 128,
      width: 128,
    },
  });

  const t = levels.map((n) => (
    <Fragment key={n.name}>
      {n.type === "stream" && <StreamHeading key={n.name} stream={n} />}
      {(n.type === "normal" || n.type === "working") && (
        <Button
          key={n.name}
          style={n.type === "normal" ? styles.button : styles.workingButton}
          labelStyle={styles.buttonLabel}
          mode="contained"
          onPress={() => levelListener(n)}
        >
          {n.name}
        </Button>
      )}
    </Fragment>
  ));

  return (
    <View style={styles.container}>
      <>{t}</>
    </View>
  );
}
