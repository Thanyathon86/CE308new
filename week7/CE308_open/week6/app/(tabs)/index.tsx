import React from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

const products = [
  {
    id: '1',
    name: 'Premium Coffee Bean',
    price: 450,
    description: 'เมล็ดกาแฟคัดพิเศษจากยอดดอยเชียงราย คั่วกลาง หอมละมุน รสชาติเข้มข้น',
  },
  {
    id: '2',
    name: 'Green Tea Powder',
    price: 290,
    description: 'ผงชาเขียวแท้จากญี่ปุ่น เกรด Premium บดละเอียด เหมาะสำหรับทำเครื่องดื่มและขนม',
  },
  {
    id: '3',
    name: 'Oat Milk 1L',
    price: 115,
    description: 'นมโอ๊ตออร์แกนิค ไม่มีน้ำตาล เหมาะสำหรับผู้แพ้แลคโตส และผู้ทานมังสวิรัติ',
  },
];

type Product = {
  id: string;
  name: string;
  price: number;
  description: string;
};

export default function MarketScreen() {
  const handleProductPress = (product: Product) => {
    router.push({
      pathname: '/details',
      params: {
        id: product.id,
        name: product.name,
        price: product.price.toString(),
        description: product.description,
      },
    });
  };

  return (
    <View className="flex-1 bg-gray-50">
      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        contentContainerClassName="p-4 gap-y-3"
        renderItem={({ item }) => (
          <TouchableOpacity
            className="flex-row items-center bg-white rounded-xl px-4 py-4 shadow-sm"
            onPress={() => handleProductPress(item)}
            activeOpacity={0.7}
          >
            <View className="flex-1">
              <Text className="text-base font-semibold text-gray-900 mb-1">
                {item.name}
              </Text>
              <Text className="text-sm font-medium text-red-500">
                ฿{item.price}
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
