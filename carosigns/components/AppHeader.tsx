import React, { useEffect } from "react";
import { BackHandler, Image } from "react-native";
import { Appbar } from "react-native-paper";
import * as Speech from "expo-speech";

import Theme from "../Theme";
import FavAction from "./FavAction";
import { running, setupState, viewSign } from "./PracticeMode";
import {
  setPracticeMode,
  setSearchSelectedSign,
  setSearchText,
  setSelectedLevel,
  setSelectedSign,
} from "../redux/appSlice";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import AppHeaderMenu from "./AppHeaderMenu";
import { Sign } from "../types/Sign";

export default function AppHeader() {
  const {
    selectedLevel,
    selectedSign,
    practiceMode,
    searchText,
    searchSelectedSign,
  } = useAppSelector((state) => state.app);

  const dispatch = useAppDispatch();
  const backButtonListener = (): boolean => {
    if (practiceMode.active) {
      if (practiceMode.state === running) {
        dispatch(setPracticeMode({ active: true, state: setupState }));
        Speech.stop();
      } else if (practiceMode.state === viewSign) {
        dispatch(setPracticeMode({ active: true, state: running }));
      } else {
        dispatch(setPracticeMode({ active: false, state: setupState }));
      }
      return true;
    }

    if (selectedSign !== undefined) {
      dispatch(setSelectedSign(undefined));
      return true;
    }
    if (selectedLevel !== undefined) {
      dispatch(setSelectedLevel(undefined));
      return true;
    }
    if (searchSelectedSign !== undefined) {
      dispatch(setSearchSelectedSign(undefined));
      return true;
    }
    if (searchText !== "") {
      dispatch(setSearchText(""));
      return true;
    }

    return false;
  };

  const appBarTitle =
    selectedLevel === undefined
      ? ""
      : selectedSign === undefined || selectedSign.name === undefined
      ? selectedLevel.name
      : selectedSign.name;

  const signLeft = () => {
    if (!selectedLevel || !selectedSign) return;
    const fc = (f: Sign) => f.name === selectedSign.name;
    const i = selectedLevel.signs.findIndex(fc);
    const si = i === 0 ? selectedLevel.signs.length - 1 : i - 1;

    dispatch(setSelectedSign(selectedLevel.signs[si]));
  };

  const signRight = () => {
    if (!selectedLevel || !selectedSign) return;
    const fc = (f: Sign) => f.name === selectedSign.name;
    const i = selectedLevel.signs.findIndex(fc);
    const si = i === selectedLevel.signs.length - 1 ? 0 : i + 1;

    dispatch(setSelectedSign(selectedLevel.signs[si]));
  };

  useEffect(() => {
    const backAction = () => {
      return backButtonListener();
    };

    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      backAction
    );

    return () => backHandler.remove();
  }, [
    selectedLevel,
    selectedSign,
    practiceMode,
    searchText,
    searchSelectedSign,
  ]);

  return (
    <Appbar.Header
      style={{
        backgroundColor: Theme.colors.background,
      }}
    >
      {!practiceMode.active && (
        <>
          {selectedLevel !== undefined && (
            <Appbar.BackAction onPress={backButtonListener} />
          )}
          {selectedSign !== undefined && (
            <Appbar.Action icon="less-than" onPress={signLeft} />
          )}
          {selectedLevel === undefined && (
            <>
              <Image
                source={require("../../assets/header-logo.png")}
                style={{ marginLeft: 5, width: 35 * 5.64, height: 35 }}
              />
              <Appbar.Content title="" />
            </>
          )}
          {selectedLevel !== undefined && (
            <Appbar.Content
              titleStyle={{
                textAlign: "center",
              }}
              title={appBarTitle}
            />
          )}

          {selectedSign !== undefined && (
            <Appbar.Action icon="greater-than" onPress={signRight} />
          )}
          {selectedSign !== undefined && <FavAction sign={selectedSign} />}
        </>
      )}
      {practiceMode.active && (
        <>
          <Appbar.BackAction onPress={backButtonListener} />
          <Appbar.Content
            titleStyle={{
              textAlign: "center",
            }}
            title={
              practiceMode.state === viewSign
                ? "Resume Practice"
                : "Practice Time"
            }
          />
        </>
      )}

      <AppHeaderMenu />
    </Appbar.Header>
  );
}
