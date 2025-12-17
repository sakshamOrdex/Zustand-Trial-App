import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import axios from 'axios';
import countStore from '../zustand/countStore'

interface Product {
    id: number,
    title: string,
    price: number,
    image: string
}

export default function MenuTab() {

    const count = countStore((state) => state.count);
    const increase = countStore((state) => state.inc);
    const decrease = countStore((state) => state.dec);

    const [data, setData] = useState<Product[]>([]);

    const getData = async () => {
        const res = await axios.get('https://fakestoreapi.com/products')
        setData(res.data)
    }

    useEffect(() => {
        getData();
    }, []);

    const renderItem = ({ item }: { item: Product }) => (
        <View style={styles.box}>
            <View style={styles.imageCtn}>
                <Image
                    style={styles.image}
                    resizeMode='contain'
                    source={{ uri: item.image }} />
            </View>
            <View style={{ flexDirection: 'column', gap: 10 }}>
                <View style={styles.textCtn}>
                    <Text style={styles.title}>$ {item.title}</Text>
                    <Text style={styles.price}>$ {item.price}</Text>
                </View>
                <View style={styles.btns}>
                    <View style={styles.btnCtn}>
                        <TouchableOpacity
                            onPress={increase}
                        >
                            <Text style={styles.btn}>+</Text>
                        </TouchableOpacity>
                    </View>
                    <View style={styles.btnCtn}>
                        <TouchableOpacity
                            onPress={decrease}
                        >
                            <Text style={styles.btn}>-</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </View>
    )

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTxt}>Item selected : {count}</Text>
            </View>
            <FlatList<Product>
                data={data}
                renderItem={renderItem}
                keyExtractor={(item) => item.id.toString()}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    header: {
        backgroundColor: "#4B9DA9",
        width: "100%",
        height: 50,
        marginBottom: 10,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: "center"
    },
    headerTxt: {
        fontSize: 22,
        fontWeight: 'bold',
        fontStyle: "italic"
    },
    container: { flex: 1, padding: 10, backgroundColor: '#91C6BC' },
    box: {
        flexDirection: 'row',
        marginBottom: 10,
        borderWidth: 1,
        borderRadius: 20
    },
    imageCtn: {
        padding: 10
    },
    image: {
        height: 100,
        width: 100
    },
    textCtn: {
        paddingRight: 10,
    },
    title: {
        fontSize: 16,
        fontWeight: '600',
        flexWrap: 'wrap',
    },
    price: {
        marginTop: 5,
        fontSize: 14,
    },
    btns: {
        flexDirection: 'row',
        gap: 40
    },
    btn: {
        fontSize: 32,
        fontWeight: 600
    },
    btnCtn: {
        borderWidth: 1,
        paddingHorizontal: 10,
        marginBottom: 10,
        borderRadius: 10
    }
})


