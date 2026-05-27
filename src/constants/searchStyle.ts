import { Platform, StyleSheet } from "react-native";
const styles = StyleSheet.create({
  wrapper: {
    paddingTop: 60,
    paddingHorizontal: 10,
    backgroundColor: "#0d0d1a",
  },
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#16162a",
    paddingHorizontal: 14,
    borderRadius: 14,
    height: 46,
    borderWidth: 1,

    marginTop: 20,
    borderColor: "#2a2a46",
    ...(Platform.OS === "web"
      ? {
          marginRight: 10,
          marginLeft: 10,
        }
      : {
          marginRight: 0,
          marginLeft: 0,
        }),
  },
  input: {
    flex: 1,
    marginLeft: 10,
    fontSize: 15,
    fontWeight: "500",
    color: "#f0eeff",
    ...(Platform.OS === "web" && {
      outlineStyle: "none",
    }),
  },
});
export default styles;
