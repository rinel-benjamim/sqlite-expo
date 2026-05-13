import Button from '@/components/button';
import { Input } from '@/components/input';
import { Product } from '@/components/product';

import { ProductDatabase, useProductDatabase } from '@/database/useProductDatabase';
import { router } from 'expo-router';

import { useEffect, useState } from 'react';
import { Alert, FlatList, View } from 'react-native';

export default function Index() {

    const [id, setId] = useState('');
    const [search, setSearch] = useState('');
    const [name, setName] = useState('');
    const [quantity, setQuantity] = useState('');
    const [products, setProducts] = useState<ProductDatabase[]>([]);

    const productDatabase = useProductDatabase();

    function details(item: ProductDatabase) {
        setId(String(item.id))
        setName(item.name)
        setQuantity(String(item.quantity))
    }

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

    async function list() {
        try {
            const result = await productDatabase.searchByName(search);

            setProducts(result);
        } catch (error) {
            return Alert.alert('Error' + error)
        }
    }

    async function update() {

        try {
            if (isNaN(Number(quantity)) || isNaN(Number(id))) {
                return Alert.alert('Quantidade', 'Quantidade precisa ser um número');
            }


            await productDatabase.update({ name, quantity: Number(quantity), id: Number(id) });


            Alert.alert('Sucesso', 'Produto atualizado com sucesso!')
        } catch (error) {
            console.log(error)
        }


    }

    async function handleSave() {

        if (id) {
            update()
        } else {
            create()
        }

        setId('')
        setName('')
        setQuantity('')

        await list()
    }

    async function remove(id: number) {
        try {
            await productDatabase.remove(id);

            await list()

            Alert.alert('Produto removido!');
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        list()
    }, [search])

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

            <Button label='Salvar' onPress={handleSave} />

            <Input
                placeholder='Pesquisar'
                onChangeText={setSearch}
            />

            <FlatList
                data={products}
                keyExtractor={(item) => String(item.id)}
                renderItem={({ item }) => (
                    <Product
                        data={item}
                        onPress={() => details(item)}
                        onDelete={() => remove(Number(item.id))}
                        onView={() => router.navigate(`/details/${item.id}`)}
                    />
                )}
                contentContainerStyle={{ gap: 12 }}
            />
        </View>
    )
}