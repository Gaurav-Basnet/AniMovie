import SearchFilters from "@/components/categoryCard";
import ResultCard from "@/components/searchCard";
import styles from "@/constants/searchStyle";
import { searchAI } from "@/hooks/searchAi";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import Colors from "../../constants/Colors";

type AnimeResult = {
  title: string | null;
  type: string | null;
  summary: string | null;
  tags: string[] | null;
  rating: string | null;
  status: string | null;
};

export default function SearchBar() {
  const [selected, setSelected] = useState("All");
  const [text, setText] = useState("");
  const [results, setResults] = useState<AnimeResult[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    setLoading(true);
    const result = await searchAI(text, selected);
    setResults(Array.isArray(result) ? result : [result]);
    setLoading(false);
  };

  return (
    <View style={{ flex: 1, backgroundColor: Colors.background }}>
      <SearchFilters selected={selected} setSelected={setSelected} />
      <View style={styles.container}>
        <Ionicons name="search" size={18} color={Colors.gradientStart} />
        <TextInput
          placeholder="Search...."
          placeholderTextColor={Colors.gray}
          style={styles.input}
          value={text}
          onChangeText={setText}
        />
        <Pressable>
          {text.length && !loading ? (
            <Ionicons
              name="search"
              size={20}
              color={Colors.gradientStart}
              onPress={handleSearch}
            />
          ) : null}
        </Pressable>
      </View>

      {loading ? (
        <View style={list.loadingWrapper}>
          <ActivityIndicator size="large" color={Colors.gradientStart} />
          <Text style={list.loadingText}>Searching...</Text>
        </View>
      ) : (
        <FlatList
          data={results}
          keyExtractor={(_, i) => i.toString()}
          contentContainerStyle={list.container}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={list.empty}>
              <Text style={list.emptyIcon}>（・ω・）</Text>
              <Text style={list.emptyText}>
                {text.length > 0
                  ? "No results found."
                  : "Search for an anime..."}
              </Text>
            </View>
          }
          renderItem={({ item, index }) => (
            <ResultCard item={item} index={index} />
          )}
        />
      )}
    </View>
  );
}

const list = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 32,
  },
  empty: {
    alignItems: "center",
    marginTop: 80,
    gap: 10,
  },
  loadingWrapper: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
  loadingText: {
    fontSize: 14,
    color: "#4a4a6a",
    fontWeight: "600",
  },
  emptyIcon: { fontSize: 36 },
  emptyText: { fontSize: 14, color: "#4a4a6a", fontWeight: "600" },
});
