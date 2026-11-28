import {
  Image,
  ImageResolvedAssetSource,
  ImageSourcePropType,
  Platform,
} from "react-native";

const ImageShim = (): void => {
  // fix resolveAssetSource call for web :^(
  if (Platform.OS === "web") {
    (
      Image as unknown as {
        resolveAssetSource: (
          source: ImageSourcePropType
        ) => ImageResolvedAssetSource;
      }
    ).resolveAssetSource = (
      source: ImageSourcePropType
    ): ImageResolvedAssetSource => ({
      uri: typeof source === "string" ? source : "",
      width: 1,
      height: 1,
      scale: 1,
    });
  }
};

export default ImageShim;
