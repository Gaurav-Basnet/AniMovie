import { ActivityIndicator, FlatList, Pressable, View } from "react-native";

import { router } from "expo-router";
import AnimeCard from "../../components/animeCard";
import colors from "../../constants/Colors";
import styles from "../../constants/Style";
import { useFetchAnime } from "../../hooks/useFetchAnime";
export default function HomeFeed() {
  const { data, loading } = useFetchAnime();

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="black" />
      </View>
    );
  }

  return (
    <FlatList
      style={{ padding: 20, backgroundColor: colors.background }}
      data={data}
      keyExtractor={(item: any) => item.mal_id.toString()}
      renderItem={({ item }) => (
        <Pressable
          onPress={() => {
            router.push({
              pathname: "/[id]",
              params: { id: item.mal_id },
            });
          }}
        >
          <AnimeCard item={item} />
        </Pressable>
      )}
    />
  );
}
