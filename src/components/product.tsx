import { Pressable, PressableProps, Text, TouchableOpacity } from "react-native";

import { MaterialIcons } from '@expo/vector-icons';

type Props = PressableProps & {
    data: {
        name: string
        quantity: number
    }

    onDelete: () => void
    onView: () => void
}

export function Product({ data, onDelete, onView, ...rest }: Props) {
    return (
        <Pressable
            {...rest}
            style={{backgroundColor: '#cecece', padding: 24, borderRadius: 5, gap: 12, flexDirection: "row"}}
        >
            <Text style={{flex: 1}}> {data.name} - {data.quantity} </Text>

            <TouchableOpacity onPress={onDelete}>
                <MaterialIcons name='delete' size={24} color={'red'} />
            </TouchableOpacity>

            <TouchableOpacity onPress={onView}>
                <MaterialIcons name='visibility' size={24} color={'blue'} />
            </TouchableOpacity>
        </Pressable>
    )
}