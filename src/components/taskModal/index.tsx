import { KeyboardAvoidingView, Modal, ModalProps, Platform, StyleSheet, View } from "react-native";

type TaskModalProps = ModalProps & {
    isOpen: boolean
    withInput?: boolean
}

export const TaskModal = ({ isOpen, withInput, children, ...rest }: TaskModalProps) => {

    const content = withInput ? (
        <KeyboardAvoidingView
        style={modalStyle.KAV}
            behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
            {children}
        </KeyboardAvoidingView>
    ) : (
        <View style={modalStyle.KAV}>
            {children}
        </View>
    )

    return (
        <Modal
            animationType="slide"
            visible={isOpen}
            transparent={true}
            statusBarTranslucent
            {...rest}
            style={modalStyle.modal}
        >
            {content}
        </Modal>
    )
}

const modalStyle = StyleSheet.create({
    modal: {
        flex: 1
    },

    KAV: {
        flex: 1,
        paddingHorizontal: 12,
        justifyContent: "center",
        backgroundColor: "#0000002e",
        alignItems: "center"
    }
})