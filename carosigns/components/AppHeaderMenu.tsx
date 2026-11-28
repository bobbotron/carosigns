import React, { useState } from "react";
import { Pressable, StyleSheet } from "react-native";
import { Appbar, Menu, Portal } from "react-native-paper";
import SignsDB from "../data/SignDb";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import {
  setPracticeMode,
  setSelectedLevel,
  setSelectedSign,
} from "../redux/appSlice";
import { setupState } from "./PracticeMode";

export default function AppHeaderMenu() {
  const { favourites } = useAppSelector((state) => state.favourites);
  const dispatch = useAppDispatch();

  const [visible, setVisible] = useState(false);
  const openMenu = () => {
    setVisible(true);
  };
  const closeMenu = () => setVisible(false);

  const showFavSigns = () => {
    const favLevel = {
      name: "My Saved Signs",
      type: "normal" as const,
      isfavourites: true,
      signs: SignsDB.Signs.filter((s) => favourites.includes(s.name)),
    };
    dispatch(setSelectedLevel(favLevel));
    dispatch(setSelectedSign(undefined));
    dispatch(setPracticeMode({ active: false, state: setupState }));
    setVisible(false);
  };
  const showPracticeMode = () => {
    dispatch(setPracticeMode({ active: true, state: setupState }));

    setVisible(false);
  };
  return (
    <>
      {visible && (
        <Portal>
          <Pressable
            style={[
              StyleSheet.absoluteFill,
              { width: "100%", height: "100%" },
            ]}
            onPress={closeMenu}
          />
        </Portal>
      )}
      <Menu
        key={String(visible)}
        style={{ zIndex: 1000 }}
        visible={visible}
        onDismiss={closeMenu}
        anchor={<Appbar.Action icon="dots-vertical" onPress={openMenu} />}
      >
        <Menu.Item
          onPress={showFavSigns}
          title="My Saved Signs"
          leadingIcon="star"
        />
        <Menu.Item
          onPress={showPracticeMode}
          title="Practice Time"
          leadingIcon="motion-play-outline"
        />
      </Menu>
    </>
  );
}
