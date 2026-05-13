import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Text, View } from "react-native";

import { useProductDatabase } from "@/database/useProductDatabase";


export default function Details() {

    const [data, setData] = useState({
        name: '',
        quantity: 0
    })

    
    const params = useLocalSearchParams<{ id: string }>()

    const productDatabase = useProductDatabase();

    useEffect(() => {
        productDatabase.show(Number(params.id)).then(response =>{
            if(response){
                setData({
                    name: response.name,
                    quantity: response.quantity
                })
            }
        } )
    }, [params.id])

    return (
        <View
            style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}
        >
            <Text style={{ fontSize: 32 }}>
                ID: {params.id}
                Quantidae: {data.name}
                Nome: {data.quantity}
            </Text>
            <Text>
            </Text>
        </View>
    )
}