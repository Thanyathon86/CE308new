import React from 'react';
import { View, Button } from 'react-native';
import { useAudioPlayer } from 'expo-audio';

// ตัวอย่าง URL ไฟล์เสียง สามารถเปลี่ยนเป็นไฟล์อื่นได้
const audioUrl = 'https://music.youtube.com/watch?v=dUBKgu-uS5A&si=Bv23eSJ0lf111oib';

export default function AudioExample() {
  const player = useAudioPlayer(audioUrl);

  // ตัวอย่างการตั้งค่าคุณภาพเสียง
  const setQuality = () => {
    player.volume = 0.7; // 70%
    player.playbackRate = 1.2; // เร็วขึ้นเล็กน้อย
  };

  return (
    <View style={{ gap: 10, padding: 20 }}>
      <Button title="Play" onPress={() => player.play()} />
      <Button title="Pause" onPress={() => player.pause()} />
      <Button title="Seek to 10s" onPress={() => player.seekTo(10)} />
      <Button title="Set Quality" onPress={setQuality} />
    </View>
  );
}
