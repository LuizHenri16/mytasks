import { MaterialIcons } from "@expo/vector-icons";
import { StyleSheet, TouchableOpacity, View } from "react-native";

type CheckProps = {
    isChecked: boolean; 
    onToggle: (checked: boolean) => void; 
};

export const Check = ({isChecked, onToggle}: CheckProps) => {

  return (
    <TouchableOpacity  
      style={styles.centered}
      onPress={() => onToggle(!isChecked)}
      activeOpacity={0.7}
    >
      <View  >
        <MaterialIcons 
          name={isChecked ? "check-box" : "check-box-outline-blank"} 
        size={28}
          style={styles.check}
        />
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  check:{
    marginTop: 2,
    color: "#000000",
  },

  centered: {
    height: 32
  }
})
