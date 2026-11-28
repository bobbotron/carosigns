import React, { useState } from "react";
import {
  Image,
  StyleSheet,
  useWindowDimensions,
  View,
  Platform,
} from "react-native";
import { Card, SegmentedButtons, Text } from "react-native-paper";
import HtmlRenderer from "./HtmlRenderer";
import MaterialIcons from "@expo/vector-icons/MaterialCommunityIcons";
import MasterGeneralHandbookTextLink from "./MasterGeneralHandbookTextLink";
import theme from "../Theme";
import DropDownPicker from "react-native-dropdown-picker";
import _ from "lodash";
import ImageShim from "../utils/ImageShim";
import { Deductions, Sign, WorkingLevelKey } from "../types/Sign";

interface SignDetailProps {
  sign: Sign;
}

export default function SignDetail({ sign }: SignDetailProps) {
  const window = useWindowDimensions();
  const [signDetailState, setSignDetailState] = useState("description");
  const isNormalSign = sign.signType === "normal";
  const isWorkingSign = sign.signType === "working";
  const workingStates: { label: string; value: WorkingLevelKey }[] = [
    { label: "Rookie", value: "rookie" },
    { label: "Elite", value: "elite" },
    { label: "Expert", value: "expert" },
  ];
  const [open, setOpen] = useState(false);
  const [workingLevelState, setWorkingLevelState] =
    useState<WorkingLevelKey>("rookie");
  const currentWorkingLevel = sign.levels?.[workingLevelState];

  const description = isNormalSign
    ? sign.description
    : currentWorkingLevel?.procedure;

  const hasDescriptionDetail = isNormalSign
    ? sign.tips !== undefined
    : currentWorkingLevel?.passRequirements !== undefined;

  ImageShim();

  const layoutImage =
    isWorkingSign &&
    currentWorkingLevel?.layoutImages &&
    !_.isEmpty(currentWorkingLevel.layoutImages)
      ? Image.resolveAssetSource(currentWorkingLevel.layoutImages[0])
      : undefined;
  const layoutImageRatio =
    layoutImage?.height && layoutImage?.width
      ? layoutImage.height / layoutImage.width
      : 1;

  const logoImage =
    sign.icon === undefined ? undefined : Image.resolveAssetSource(sign.icon);
  const logoImageRatio =
    logoImage?.height && logoImage?.width
      ? logoImage.height / logoImage.width
      : 1;

  const procedureImage =
    isWorkingSign &&
    currentWorkingLevel?.procedureImages &&
    !_.isEmpty(currentWorkingLevel.procedureImages)
      ? Image.resolveAssetSource(currentWorkingLevel.procedureImages[0])
      : undefined;
  const procedureImageRatio =
    procedureImage?.height && procedureImage?.width
      ? procedureImage.height / procedureImage.width
      : 1;

  const styles = StyleSheet.create({
    logo: {
      width: window.width * 0.9,
      height: window.width * 0.9 * logoImageRatio,
    },
    logoLayout: {
      width: window.width * 0.9,
      height: window.width * 0.9 * layoutImageRatio,
      resizeMode: "contain",
      marginTop: 20,
    },
    procedureLayout: {
      width: window.width * 0.9,
      height: window.width * 0.9 * procedureImageRatio,
      resizeMode: "contain",
      marginTop: 10,
      marginBottom: 40,
    },
    selectedSign: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      marginBottom: 40,
    },
    rewardContainer: {
      flex: 1,
      alignContent: "center",
      justifyContent: "center",
    },
    workingContainer: {
      alignContent: "center",
      justifyContent: "center",
      marginBottom: 40,
    },
    rewardText: {
      textAlign: "center",
      paddingLeft: 10,
      paddingRight: 10,
      paddingBottom: 10,
    },
    html: {},
    a: {},
    routes: {
      backgroundColor: "#ffffff",
      paddingTop: 20,
      flex: 1,
      paddingLeft: 10,
      paddingRight: 10,
    },
    descriptionName: {
      fontSize: 20,
      color: theme.colors.primary,
      fontWeight: "bold",
      paddingBottom: 5,
    },
    deductionHeader: {
      fontWeight: "bold",
      color: theme.colors.primary,
      paddingBottom: 10,
    },
    deductionNotice: {
      fontWeight: "bold",
    },
    deductionLink: {
      textDecorationLine: "underline",
    },
  });

  const passRequirementsToHTML = (requirements: string[]): string =>
    requirements.map((x) => " ✓ " + x + "<br/>").join("");
  const contentWidth = window.width;
  const workingStateLabel =
    workingStates.find((x) => x.value === workingLevelState)?.label ?? "";

  const DescriptionComponent = () => (
    <View style={styles.routes}>
      <Text style={styles.descriptionName}>
        {sign.title}
        {isWorkingSign ? " - " + workingStateLabel : ""}
      </Text>
      <Text> </Text>
      {description !== undefined &&
        typeof description === "function" &&
        description()}
      {description !== undefined && typeof description !== "function" && (
        <HtmlRenderer
          key="desc"
          style={styles.html}
          contentWidth={contentWidth}
          source={{ html: description }}
        />
      )}
      {description === undefined && (
        <>
          <Text>Not set.</Text>
        </>
      )}
      {isWorkingSign &&
        currentWorkingLevel?.procedureImages &&
        !_.isEmpty(currentWorkingLevel.procedureImages) && (
          <>
            <Image
              source={currentWorkingLevel.procedureImages[0]}
              style={styles.procedureLayout}
            />
          </>
        )}
      {hasDescriptionDetail && (
        <>
          <Card>
            <Card.Content>
              <>
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: Platform.OS === "ios" ? "center" : "baseline",
                  }}
                >
                  <View style={{ flex: 1 }}>
                    <Text
                      style={{
                        color: theme.colors.primary,
                        fontWeight: "bold",
                        fontSize: 20,
                        marginBottom: 10,
                        marginLeft: 0,
                      }}
                    >
                      {isNormalSign && <>Helpful Hints</>}
                      {isWorkingSign && <>Pass Requirements</>}
                    </Text>
                  </View>
                </View>

                <HtmlRenderer
                  key="tips"
                  contentWidth={contentWidth}
                  source={{
                    html: isNormalSign
                      ? sign.tips ?? ""
                      : passRequirementsToHTML(
                          currentWorkingLevel?.passRequirements ?? []
                        ),
                  }}
                />
              </>
            </Card.Content>
          </Card>
        </>
      )}
    </View>
  );

  const generateDeductions = (d: Deductions | undefined): string => {
    if (d === undefined) {
      return "";
    }
    const toBullets = (x: string) => "• " + x + "<br/>\n";
    let r = "";
    if (d.minor !== undefined && d.minor.length > 0) {
      r +=
        "<b>Minor (1 to 2 points)</b><br/>" +
        d.minor.map(toBullets).join("") +
        "<br/>\n";
    }
    if (d.substantial !== undefined && d.substantial.length > 0) {
      r +=
        "<b>Substantial (3 to 5 points)</b><br/>" +
        d.substantial.map(toBullets).join("") +
        "<br/>\n";
    }
    if (d.nq !== undefined && d.nq.length > 0) {
      r +=
        "<b>Non-Qualifying</b><br/>\n" +
        d.nq.map(toBullets).join("") +
        "<br/>\n";
    }
    return r;
  };

  const FaultComponent = () => (
    <View style={styles.routes}>
      {isNormalSign && (
        <>
          <Text style={styles.deductionHeader}>
            Common deductions for this sign include:
          </Text>
          {sign.deductions && (
            <HtmlRenderer
              key="faultHtml"
              contentWidth={contentWidth}
              style={styles.html}
              source={{
                html: generateDeductions(sign.deductions),
              }}
            />
          )}
          <Text style={styles.deductionNotice}>
            See the <MasterGeneralHandbookTextLink /> for a complete list of
            deductions.
          </Text>
        </>
      )}
      {isWorkingSign && (
        <>
          <Text style={styles.descriptionName}>
            {sign.title}
            {isWorkingSign ? " - " + workingStateLabel : ""}
          </Text>
          {currentWorkingLevel?.layout &&
            !_.isEmpty(currentWorkingLevel.layout) && (
              <>
                <HtmlRenderer
                  key="layout"
                  contentWidth={window.width}
                  source={{
                    html: currentWorkingLevel.layout,
                  }}
                />
              </>
            )}
          {currentWorkingLevel?.layoutImages &&
            !_.isEmpty(currentWorkingLevel.layoutImages) && (
              <>
                <Image
                  source={currentWorkingLevel.layoutImages[0]}
                  style={styles.logoLayout}
                />
              </>
            )}

          {_.isEmpty(currentWorkingLevel?.layoutImages) && (
            <>
              <Text>Not set.</Text>
            </>
          )}
        </>
      )}
    </View>
  );

  return (
    <View style={styles.selectedSign}>
      <Image source={sign.icon} style={styles.logo} />
      {sign.reward && (
        <View style={styles.rewardContainer}>
          <MaterialIcons
            name="bone"
            size={32}
            color="black"
            style={styles.rewardText}
          />
          <Text style={styles.rewardText}>Reinforcement station</Text>
        </View>
      )}
      {sign.changeSide && (
        <View style={styles.rewardContainer}>
          <MaterialIcons
            name="swap-horizontal-bold"
            size={32}
            color="black"
            style={styles.rewardText}
          />
          <Text style={styles.rewardText}>
            Station results in a change of heeling side
          </Text>
        </View>
      )}
      {sign.limitedCues && (
        <View style={styles.workingContainer}>
          <MaterialIcons
            name="account-voice-off"
            size={32}
            color="black"
            style={styles.rewardText}
          />
          <Text style={styles.rewardText}>Limited cues allowed</Text>
        </View>
      )}

      {isWorkingSign && (
        <View
          style={{
            zIndex: 200,
            paddingBottom: 20,
          }}
        >
          <DropDownPicker
            multiple={false}
            items={workingStates}
            open={open}
            value={workingLevelState}
            listMode={"SCROLLVIEW"}
            setOpen={setOpen}
            setValue={setWorkingLevelState}
          />
        </View>
      )}
      <SegmentedButtons
        value={signDetailState}
        onValueChange={setSignDetailState}
        buttons={[
          {
            value: "description",
            label: isNormalSign ? "Description" : "Procedure",
          },
          {
            value: "deductions",
            label: isNormalSign ? "Deductions" : "Layout",
          },
        ]}
        theme={{
          colors: {
            secondaryContainer: "rgb(239, 246, 234)",
          },
        }}
      />
      {signDetailState === "description" && <DescriptionComponent />}
      {signDetailState === "deductions" && <FaultComponent />}
    </View>
  );
}
