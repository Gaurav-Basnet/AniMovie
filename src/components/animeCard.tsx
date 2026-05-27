import { Image, Text, View } from "react-native";
import styles from "../constants/Style";
export default function AnimeCard({ item }: { item: any }) {
  const score = item.score ?? null;

  return (
    <View style={styles.cardfeed}>
      {/* Poster */}
      <Image
        source={{
          uri: item.images?.webp?.image_url ?? item.images?.jpg?.image_url,
        }}
        style={styles.image}
      />

      {/* Info */}
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={2}>
          {item.title}
        </Text>
        {item.title_japanese ? (
          <Text style={styles.titleJP} numberOfLines={1}>
            {item.title_japanese}
          </Text>
        ) : null}

        <View style={styles.row}>
          <View style={styles.typeBadge}>
            <Text style={styles.typeBadgeText}>{item.type ?? "—"}</Text>
          </View>
          <Text style={styles.episodes}>
            {item.episodes ? `${item.episodes} eps` : "Ongoing"}
          </Text>
        </View>

        {score ? (
          <View style={styles.scoreRow}>
            <Text style={styles.scoreStar}>★</Text>
            <Text style={styles.scoreText}>{score.toFixed(2)}</Text>
          </View>
        ) : null}
      </View>

      {/* Rank pill */}
      {item.rank ? (
        <View style={styles.rankPill}>
          <Text style={styles.rankText}>#{item.rank}</Text>
        </View>
      ) : null}
    </View>
  );
}
