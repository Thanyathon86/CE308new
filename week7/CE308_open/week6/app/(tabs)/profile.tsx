import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileScreen() {
  return (
    <View className="flex-1 bg-gray-50 items-center pt-10">

      {/* Avatar */}
      <View className="w-28 h-28 rounded-full bg-gray-200 items-center justify-center mb-4">
        <Ionicons name="person" size={60} color="#9CA3AF" />
      </View>

      {/* ชื่อและอีเมล */}
      <Text className="text-2xl font-bold text-gray-900 mb-1">Thanyathon Wongchun</Text>
      <Text className="text-sm text-gray-500 mb-8">Tonnam@example.com</Text>

      {/* Info Card */}
      <View className="bg-white rounded-2xl w-11/12 px-5 shadow-sm">

        <View className="flex-row items-center py-4 gap-x-3">
          <Ionicons name="call-outline" size={18} color="#6B7280" />
          <Text className="text-base text-gray-700">098 8445 7985</Text>
        </View>

        <View className="h-px bg-gray-100" />

        <View className="flex-row items-center py-4 gap-x-3">
          <Ionicons name="location-outline" size={18} color="#6B7280" />
          <Text className="text-base text-gray-700">ชลบุรี</Text>
        </View>

      </View>
    </View>
  );
}
