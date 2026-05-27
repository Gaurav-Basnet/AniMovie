import { useQuotes } from "@/hooks/getQuotes";
import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import colors from "../../constants/Colors";
import styles from "../../constants/Style";
// const clearAllData = async () => {
//   try {
//     await AsyncStorage.clear();
//     console.log("Storage successfully cleared!");
//   } catch (error) {
//     console.error("Failed to clear the storage:", error);
//   }
// };

export default function Profile() {
  const [username, setUsername] = useState<string>("Anime Fan");
  const [input, setInput] = useState("");
  useEffect(() => {
    loadUser();
  }, []);
  const loadUser = async () => {
    try {
      const value = await AsyncStorage.getItem("username");

      if (value) {
        const parsed = JSON.parse(value);
        setUsername(parsed.name);
      }
    } catch (e) {
      console.log(e);
    }
  };

  const initials = username
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  const { data, loading } = useQuotes();

  const num = data ? Math.floor(Math.random() * 30) : 0;

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="black" />
      </View>
    );
  }

  return (
    <View style={styles.root}>
      {/* Avatar */}
      <View style={styles.avatarWrap}>
        <View style={styles.avatar}>
          <Text style={styles.initials}>{initials}</Text>
        </View>
        <View style={styles.avatarRing} />
      </View>

      {/* Name */}
      <Text style={styles.name}>{username}</Text>
      <Text style={styles.sub}>Anime Enthusiast</Text>
      {/* Card */}
      <View style={styles.card}>
        <Text style={styles.label}>DISPLAY NAME</Text>
        <TextInput
          style={styles.input}
          value={input}
          onChangeText={setInput}
          placeholder="Enter your name..."
          placeholderTextColor={colors.gray}
          selectionColor={colors.primary}
          maxLength={30}
        />
        <TouchableOpacity
          style={[styles.saveBtn, !input.trim() && { opacity: 0.4 }]}
          onPress={async () => {
            const trimmedInput = input.trim();
            if (!trimmedInput) return;

            try {
              await AsyncStorage.setItem(
                "username",
                JSON.stringify({ name: trimmedInput }),
              );
              setUsername(trimmedInput);
              setInput("");
            } catch (error) {
              console.log(error);
            }
          }}
          activeOpacity={0.8}
          disabled={!input.trim()}
        >
          <Text style={styles.saveBtnText}>Save</Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.quote}>{data.quotes[num]?.quote}</Text>
    </View>
  );
}
