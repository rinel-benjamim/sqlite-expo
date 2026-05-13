import { useSQLiteContext } from "expo-sqlite"

export type ProductDatabase = {
    id: number
    name: string
    quantity: number
}

export function useProductDatabase() {

    const database = useSQLiteContext()

    const statement = database.prepareAsync(
        'INSERT INTO products (name, quantity) VALUES ($name, $quantity)'
    );

    async function create(data: Omit<ProductDatabase, 'id'>) {
        try {

            const result = (await statement).executeAsync({
                $name: data.name,
                $quantity: data.quantity
            })

            const insertedRowId = (await result).lastInsertRowId.toLocaleString()

            return { insertedRowId }
        } catch (error) {
            throw error

        }finally{
            (await statement).finalizeAsync();
        }
    }

    return { create }
}