import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Icon } from "react-native-elements";
import { Check } from "../checkbox";

type TaskProps = {
    id: number,
    task?: string,
    completed: boolean, 
    onToggleCompletion: (taskId: number) => void;
    onDeleteTask: (taskId: number) => void;
}

export const Task = ({ task, completed, id, onToggleCompletion, onDeleteTask }: TaskProps) => {

    return (
        <View style={ !completed ? style.taskBox : style.taskBoxChecked}>
            <Check isChecked={completed} onToggle={() => onToggleCompletion(id)}/>
            <Text style={style.text}>{task}</Text>
            <TouchableOpacity onPress={() => onDeleteTask(id)}>
                <Icon name="trash" type="font-awesome" color={"black"} size={20}></Icon>
            </TouchableOpacity>
        </View>
    )
}

const style = StyleSheet.create({
    taskBox: {
        width: "100%",
        justifyContent: "space-between",
        alignItems: "center",
        paddingVertical: 12,
        paddingHorizontal: 10,
        flexDirection: "row",
        marginTop: 10,

        backgroundColor: "#F7F7F7",

        borderWidth: 1,
        borderColor: "#000",
        borderRadius: 15,
    },

    taskBoxChecked: {
         width: "100%",
        justifyContent: "space-between",
        alignItems: "center",
        paddingVertical: 12,
        paddingHorizontal: 10,
        flexDirection: "row",
        marginTop:10,

        backgroundColor: "rgba(127,187,149, .7)",
        opacity: .8,

        borderWidth: 1,
        borderColor: "#000",
        borderRadius: 15,
    },

    text: {
        fontSize: 15,
        fontFamily: "Montserrat"
    }
})