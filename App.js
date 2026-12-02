
import React, { useState } from 'react';
import { View, Text, TextInput, Pressable } from 'react-native';

export default function App() {
  const [text, setText] = useState('');
  const [saved, setSaved] = useState('');

  const save = () => {
    if (text.trim() !== '') setSaved(text.trim());
  };

  const clear = () => {
    setText('');
    setSaved('');
  };

  return (
    <View style={{ flex: 1, padding: 20, justifyContent: 'center' }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold' }}>
        Ghi nhớ nhanh
      </Text>

      <TextInput
        value={text}
        onChangeText={setText}
        placeholder="Nhập nội dung..."
        style={{ borderWidth: 1, padding: 12, marginVertical: 15 }}
      />

      <Pressable onPress={save} style={{ backgroundColor: 'blue', padding: 12 }}>
        <Text style={{ color: 'white', textAlign: 'center' }}>Lưu</Text>
      </Pressable>

      <Pressable onPress={clear} style={{ backgroundColor: '#ddd', padding: 12, marginTop: 10 }}>
        <Text style={{ textAlign: 'center' }}>Xóa</Text>
      </Pressable>

      <Text style={{ marginTop: 20, fontSize: 18 }}>
        {saved ? `Nội dung đã lưu: ${saved}` : 'Chưa lưu nội dung'}
      </Text>
    </View>
  );
}
