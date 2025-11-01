import { } from "@expo-google-fonts/dev";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create(
    {
        device: {
            flex: 1,
            backgroundColor: "#ffff"
        },

        container: {
            paddingHorizontal: 24,
            gap: 10,
            flex: 1,
        },

        title: {
            fontFamily: "Montserrat",
            fontWeight: 800,
            fontSize: 24,
            marginTop: 16,
        },

        subtitle: {
            fontFamily: "Montserrat",
            fontWeight: 800,
            fontSize: 18,
        },

        bottomBar: {
            width: "100%",
            position: "fixed",
            zIndex:10,
            bottom: 0,
            padding: 14,
            alignItems: "center",
            borderTopWidth: 1,
            borderTopColor: "#D0D0D0",
            backgroundColor: "#fff",
        },

        tasksList: {
            paddingVertical: 2,
            marginTop: 5,
            marginBottom: 20,
        },

        taskForm: {
            width: "100%",
            height: 200,
            gap: 20,
            backgroundColor: "#F0F0F0",
            borderWidth: 1,
            borderColor: "#000",
            borderRadius:20,

            paddingVertical: 18,
            paddingHorizontal: 24
        },

        taskButtons: {
            flexDirection: "row",
            gap: 10,
            justifyContent: "flex-end"
        },

        cancelarButton: {
            
            paddingVertical: 6,
            paddingHorizontal: 24,

            backgroundColor: "#B26465",
            alignItems: "center",
            justifyContent: "center",

            borderRadius: 10,
            borderWidth: 1,
            borderColor: "#000",
        },

        cadastrarButton: {
            paddingVertical: 6,
            paddingHorizontal: 24,

            flexDirection: "row",
            gap: 10,

            backgroundColor: "#5991CA",
            alignItems: "center",
            justifyContent: "center",

            borderRadius: 10,
            borderWidth: 1,
            borderColor: "#000",
        },

        buttonText: {
            color: "#fff",
            fontFamily: "Montserrat",
            fontWeight: 800,
            fontSize: 14,
        }
    }
)

export default styles;