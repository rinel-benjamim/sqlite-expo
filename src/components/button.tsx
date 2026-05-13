import { Text, TouchableOpacity, TouchableOpacityProps } from "react-native";


type ButtonProps = TouchableOpacityProps & {
    label: string
}

export default function Button({label, ...res }: ButtonProps) {
    return (
        <TouchableOpacity {...res} style={{backgroundColor: '#0353fe', alignItems: 'center', justifyContent: 'center', height: 54, borderRadius: 16}} activeOpacity={0.7}>
            <Text style={{fontWeight: 'bold', fontSize: 16, color: '#fff'}}>
                {label}
            </Text>
        </TouchableOpacity>
    )
}