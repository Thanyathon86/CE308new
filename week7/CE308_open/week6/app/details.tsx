import React from 'react';
import { View, Text } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function DetailsScreen() {
  const { name, price, description } = useLocalSearchParams<{
    id: string;
    name: string;
    price: string;
    description: string;
  }>();

  return (
    <View className="flex-1 bg-gray-50">

      {/* รูปภาพสินค้า (Placeholder) */}
      <View className="w-full h-56 bg-gray-100 items-center justify-center border-b border-gray-200">
        <Ionicons name="image-outline" size={60} color="#D1D5DB" />
        <Text className="text-gray-400 text-sm mt-2">Product Image</Text>
      </View>

      {/* รายละเอียดสินค้า */}
      <View className="bg-white mx-4 mt-4 rounded-2xl p-5 shadow-sm">
        <Text className="text-2xl font-bold text-gray-900 mb-2">{name}</Text>
        <Text className="text-xl font-semibold text-red-500 mb-4">฿{price}</Text>

        <View className="h-px bg-gray-100 mb-4" />

        <Text className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2">
          รายละเอียดสินค้า
        </Text>
        <Text className="text-base text-gray-700 leading-7">{description}</Text>
      </View>

    </View>
  );
}
