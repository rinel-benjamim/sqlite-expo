import Button from '@/components/button';
import { Input } from '@/components/input';
import { useProductDatabase } from '@/database/useProductDatabase';
import { useState } from 'react';
import { Alert, View } from 'react-native';

export default function Index() {

    const [id, setId] = useState(0);
    const [name, setName] = useState('');
    const [quantity, setQuantity] = useState('');
    const [products, setProducts] = useState([]);

    const productDatabase = useProductDatabase();

    async function create() {

        try {
            if (isNaN(Number(quantity))) {
                return Alert.alert('Quantidade', 'Quantidade precisa ser um número');
            }


            const result = await productDatabase.create({ name, quantity: Number(quantity) });

            Alert.alert('Sucesso', `Produto cadastrado com ID: ${result.insertedRowId}`)
        } catch (error) {
            console.log(error)
        }


    }

    return (
        <View style={{ flex: 1, justifyContent: 'center', paddingHorizontal: 20, gap: 10 }}>
            <Input
                placeholder='Nome'
                onChangeText={setName}
                value={name}
            />
            <Input
                placeholder='Quantidade'
                keyboardType='numeric'
                onChangeText={setQuantity}
                value={quantity}
            />

            <Button label='Cadastrar' onPress={create} />
        </View>
    )
}