import { StyleSheet, Text, TextInput, TextInputProps } from "react-native";

interface InputProps {
    label?: string
}

export const Input: React.FC<InputProps & TextInputProps> = ({ label, ...rest }) => {
    return (
        <>
            {label ? <Text>{label}</Text> : ""}
            <TextInput style={style.input} {...rest} />
        </>

    )
}

const style = StyleSheet.create({
    input: {
        width: "100%",
        height: 60,
        paddingHorizontal: 15,
        borderRadius: 20,

        backgroundColor: "#ffff",
        borderWidth: 1,
        borderColor: "#000",
        fontSize: 16,
        fontFamily: "Montserrat"
    },
})