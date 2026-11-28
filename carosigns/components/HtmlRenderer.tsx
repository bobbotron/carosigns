import React from "react";
import RenderHtml, {
  MixedStyleRecord,
  RenderHTMLProps,
} from "react-native-render-html";
import { StyleProp, useWindowDimensions, ViewStyle } from "react-native";
import theme from "../Theme";

const defaultTagStyles: MixedStyleRecord = {
  b: { fontWeight: "bold" },
  strong: { fontWeight: "bold" },
  a: { color: theme.colors.primary, textDecorationLine: "underline" },
};

export interface HtmlRendererProps
  extends Omit<RenderHTMLProps, "contentWidth"> {
  contentWidth?: number;
  style?: StyleProp<ViewStyle>;
}

export default function HtmlRenderer({
  source,
  contentWidth,
  ...props
}: HtmlRendererProps) {
  const window = useWindowDimensions();
  const width = contentWidth || window.width;
  return (
    <RenderHtml
      contentWidth={width}
      source={source}
      tagsStyles={defaultTagStyles}
      {...props}
    />
  );
}
