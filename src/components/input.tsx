import { StyleSheet, TextInput, TextInputProps } from "react-native";

export function Input({...rest}: TextInputProps){
    return <TextInput style={styles.input} {...rest} />
}

const styles = StyleSheet.create({
    input:{
        borderWidth: 1,
        height: 54,
        borderColor: '#999',
        borderRadius: 16,
        
        paddingLeft: 10
    }
})