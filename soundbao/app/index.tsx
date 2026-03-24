import React, { useState, useEffect } from 'react';
import { View, Text, Button, StyleSheet, ScrollView, Alert } from 'react-native';
import { Audio, Video, ResizeMode, AVPlaybackStatus } from 'expo-av';
import Slider from '@react-native-community/slider';

export default function MediaScreen() {
  const [sound, setSound] = useState<Audio.Sound | null>(null);
  const [status, setStatus] = useState<any>(null); // ปรับเป็น any เพื่อลดปัญหา Type mismatch

  // --- 1. ฟังก์ชันเล่นเสียง ---
  async function playSound() {
    try {
      if (sound) {
        await sound.playAsync();
      } else {
        const { sound: newSound } = await Audio.Sound.createAsync(
          require('./mixkit-playful-10.mp3'), 
          { shouldPlay: true }
        );
        setSound(newSound);
        newSound.setOnPlaybackStatusUpdate((s) => {
          if (s.isLoaded) setStatus(s);
        });
      }
    } catch (error) {
      console.log("Audio Error:", error);
      Alert.alert("Error", "ไม่สามารถโหลดไฟล์เสียงได้");
    }
  }

  const pauseSound = async () => { if (sound) await sound.pauseAsync(); };

  const skipForward = async () => {
    if (sound && status) {
      await sound.setPositionAsync(status.positionMillis + 10000);
    }
  };

  const skipBackward = async () => {
    if (sound && status) {
      await sound.setPositionAsync(status.positionMillis - 10000);
    }
  };

  const seekSound = async (value: number) => {
    if (sound) await sound.setPositionAsync(value);
  };

  useEffect(() => {
    return sound ? () => { sound.unloadAsync(); } : undefined;
  }, [sound]);

  const position = status?.positionMillis || 0;
  const duration = status?.durationMillis || 0;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>🎵 My Media Player</Text>

      {/* --- ส่วน Audio --- */}
      <View style={styles.card}>
        <Text style={styles.title}>Audio Control</Text>
        <View style={styles.row}>
          <Button title="-10s" onPress={skipBackward} color="#555" />
          <Button title="PLAY" onPress={playSound} color="green" />
          <Button title="PAUSE" onPress={pauseSound} color="orange" />
          <Button title="+10s" onPress={skipForward} color="#555" />
        </View>

        <Text style={styles.timeText}>
          {Math.floor(position / 1000)}s / {Math.floor(duration / 1000)}s
        </Text>

        <Slider
          style={styles.slider}
          minimumValue={0}
          maximumValue={duration || 1}
          value={position}
          onSlidingComplete={seekSound}
          minimumTrackTintColor="#1EB1FC"
          maximumTrackTintColor="#d3d3d3"
        />
      </View>

      <View style={{ height: 25 }} />

      {/* --- ส่วน Video --- */}
      <View style={styles.card}>
        <Text style={styles.title}>Video Player (Local)</Text>
        <View style={styles.videoContainer}>
          <Video
            style={styles.smallVideo}
            source={require('./123.mp4')} 
            useNativeControls
            resizeMode={ResizeMode.CONTAIN} 
            isLooping
          />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flexGrow: 1, 
    padding: 20, 
    backgroundColor: '#f8f9fa', 
    alignItems: 'center' 
  },
  header: { 
    fontSize: 24, 
    fontWeight: 'bold', 
    marginVertical: 25, 
    color: '#333' 
  },
  card: { 
    backgroundColor: '#fff', 
    padding: 20, 
    borderRadius: 15, 
    width: '100%', 
    elevation: 4,
    alignItems: 'center'
  },
  title: { 
    fontSize: 18, 
    fontWeight: 'bold', 
    marginBottom: 15, 
    color: '#444' 
  },
  row: { 
    flexDirection: 'row', 
    justifyContent: 'center', 
    gap: 8 
  },
  timeText: { 
    textAlign: 'center', 
    marginVertical: 12, 
    fontSize: 16,
    color: '#666'
  },
  slider: { 
    width: '100%', 
    height: 40 
  },
  videoContainer: {
    width: 280,        // ปรับขนาดกรอบให้เล็กลง
    height: 157,       // สัดส่วน 16:9
    backgroundColor: '#000', 
    borderRadius: 10,
    overflow: 'hidden'
  },
  smallVideo: { 
    width: '100%', 
    height: '100%' 
  },
});