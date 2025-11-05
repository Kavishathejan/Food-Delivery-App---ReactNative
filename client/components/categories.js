import { View, Text, ScrollView, TouchableOpacity } from 'react-native'
import React, { useEffect } from 'react'
import { categories } from '../constants/index'
import { Image } from 'react-native';
import { useState } from 'react';
import { getCategories } from '../api';
import { urlFor } from '../sanity';


export default function Categories() {
    const [activeCategory, setActiveCategory] = useState(null);
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        getCategories().then(data => {
            setCategories(data)
        })
    }, [])

    return (
        <View className="mt-4">
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                className="overflow-visible"
                contentContainerStyle={{
                    paddingHorizontal: 15
                }}
            >
                {
                    categories.map((category, index) => {
                        let isActive= category._id == activeCategory;
                        let btnClass = isActive? 'bg-gray-600':'bg-gray-200';
                        let textClass = isActive? 'font-semibold text-gray-800' : 'text-gray-500';
                        return (

                            <View key={index} className="flex justify-center items-center mr-6">
                                <TouchableOpacity
                                onPress={()=>setActiveCategory(category._id)}
                                    className={`p-1 rounded-full shadow ${btnClass}`}>
                                    <Image
                                        style={{ height: 55, width: 55 }}
                                        source={{ uri: category.image?.asset?.url }}
                                    />

                                    

                                </TouchableOpacity><Text className={`text-sm ${textClass}`}>{category.name}</Text>
                            </View>
                        )
                    }

                    )
                }
            </ScrollView>

        </View>
    )
}