import React from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const filters = ["All", "Anime", "Manga", "Films", "Series", "Books"];

type Props = {
  selected: string;
  setSelected: (value: string) => void;
};

export default function SearchFilters({ selected, setSelected }: Props) {
  return (
    <View style={{ marginTop: 10 }}>
      <FlatList
        data={filters}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item}
        contentContainerStyle={{ paddingHorizontal: 10 }}
        renderItem={({ item }) => {
          const isActive = selected === item;

          return (
            <TouchableOpacity
              onPress={() => setSelected(item)}
              style={[styles.card, isActive && styles.activeCard]}
            >
              <Text style={[styles.text, isActive && styles.activeText]}>
                {item}
              </Text>
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: "#f2f2f2",
    borderRadius: 20,
    marginRight: 10,
  },

  activeCard: {
    backgroundColor: "black",
  },

  text: {
    color: "black",
    fontSize: 14,
  },

  activeText: {
    color: "white",
    fontWeight: "600",
  },
});
