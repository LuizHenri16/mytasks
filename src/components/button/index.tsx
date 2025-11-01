import { StyleSheet, TouchableOpacity, TouchableOpacityProps } from "react-native";
import { Icon } from "react-native-elements";

type ButtonProps = TouchableOpacityProps & {
    text?: string
    name: string
    type?: string
}

export const IconButton = ({text , name, type, ...rest }: ButtonProps) => {
    return (
        <TouchableOpacity style={style.iconButton} {...rest}>
            <Icon name={name} type={type} color={"white"}></Icon>
        </TouchableOpacity>
    )
}


const style = StyleSheet.create(
    {
        iconButton: {
            width: 50,
            height: 50,
            backgroundColor: "#5991CA",
            justifyContent: "center",
            alignItems: "center",
            borderRadius: 15,
            borderColor: "#000",
            borderWidth: 1
        },
    }
)

