import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
interface AnimeResult {
  title: string | null;
  type: string | null;
  summary: string | null;
  tags: string[] | null;
  rating: string | null;
  status: string | null;
}
interface ResultCardProps {
  item: AnimeResult;
  index: number;
}

export function ResultCard({ item, index }: ResultCardProps) {
  const accent = ACCENT_COLORS[index % ACCENT_COLORS.length];
  const firstLetter = item.title?.charAt(0).toUpperCase() ?? "?";
  const handlePress = () => {
    router.push({
      pathname: "/(searchgroups)/[title]",
      params: {
        title: item.title ?? "",
      },
    });
  };
  return (
    <Pressable
      style={({ pressed }) => [card.wrapper, pressed && { opacity: 0.75 }]}
      onPress={handlePress}
    >
      <View style={card.wrapper}>
        <View style={[card.accent, { backgroundColor: accent }]} />
        <View style={card.body}>
          {/* Top Row: Avatar + Info + Arrow */}
          <View style={card.topRow}>
            {/* Avatar */}
            <View
              style={[
                card.avatar,
                { backgroundColor: accent + "22", borderColor: accent },
              ]}
            >
              <Text style={[card.avatarLetter, { color: accent }]}>
                {firstLetter}
              </Text>
            </View>

            {/* Title + meta */}
            <View style={card.titleBlock}>
              <Text style={card.title} numberOfLines={1}>
                {item.title ?? "Unknown Title"}
              </Text>
              <View style={card.metaRow}>
                {item.type ? (
                  <View style={[card.pill, { borderColor: accent }]}>
                    <Text style={[card.pillText, { color: accent }]}>
                      {item.type}
                    </Text>
                  </View>
                ) : null}
                {item.status ? (
                  <View style={card.statusPill}>
                    <Text style={card.statusText}>{item.status}</Text>
                  </View>
                ) : null}
              </View>
            </View>

            {/* Right side: rating + arrow */}
            <View style={card.rightCol}>
              {item.rating ? (
                <View style={card.ratingBadge}>
                  <Text style={card.ratingStar}>★</Text>
                  <Text style={card.ratingText}>{item.rating}</Text>
                </View>
              ) : null}
              <Ionicons name="chevron-forward" size={16} color="#3a3a5a" />
            </View>
          </View>

          {/* Summary */}
          {item.summary ? (
            <Text style={card.summary} numberOfLines={2}>
              {item.summary}
            </Text>
          ) : null}

          {/* Tags */}
          {item.tags && item.tags.length > 0 ? (
            <View style={card.tagsRow}>
              {item.tags.slice(0, 4).map((tag, i) => (
                <View
                  key={tag}
                  style={[
                    card.tag,
                    {
                      backgroundColor: TAG_COLORS[i % TAG_COLORS.length] + "18",
                    },
                  ]}
                >
                  <Text
                    style={[
                      card.tagText,
                      { color: TAG_COLORS[i % TAG_COLORS.length] },
                    ]}
                  >
                    #{tag}
                  </Text>
                </View>
              ))}
            </View>
          ) : null}
        </View>
      </View>
    </Pressable>
  );
}

export default ResultCard;

const ACCENT_COLORS = ["#e85d9a", "#7c5cfc", "#3dbcf7", "#f9a825", "#4cde8f"];
const TAG_COLORS = ["#e85d9a", "#7c5cfc", "#3dbcf7", "#4cde8f", "#f9a825"];

const card = StyleSheet.create({
  wrapper: {
    backgroundColor: "#13132a",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#1e1e3a",
    overflow: "hidden",
    marginBottom: 10,
  },
  accent: {
    height: 3,
  },
  body: {
    padding: 14,
    gap: 10,
  },

  /* Top row */
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  /* Avatar */
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 12,
    borderWidth: 1.5,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarLetter: {
    fontSize: 20,
    fontWeight: "800",
  },

  /* Title block */
  titleBlock: {
    flex: 1,
    gap: 5,
  },
  title: {
    fontSize: 15,
    fontWeight: "700",
    color: "#f0eeff",
  },
  metaRow: {
    flexDirection: "row",
    gap: 6,
  },
  pill: {
    paddingHorizontal: 9,
    paddingVertical: 2,
    borderRadius: 20,
    borderWidth: 1,
  },
  pillText: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 0.3,
  },
  statusPill: {
    paddingHorizontal: 9,
    paddingVertical: 2,
    borderRadius: 20,
    backgroundColor: "#1e1e3a",
  },
  statusText: {
    fontSize: 10,
    fontWeight: "600",
    color: "#7070b0",
  },

  /* Right col */
  rightCol: {
    alignItems: "center",
    gap: 6,
  },
  ratingBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1e1e3a",
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 8,
    gap: 3,
  },
  ratingStar: { fontSize: 10, color: "#f9a825" },
  ratingText: { fontSize: 12, fontWeight: "800", color: "#ffe082" },

  /* Summary */
  summary: {
    fontSize: 12,
    color: "#7070a0",
    lineHeight: 18,
  },

  /* Tags */
  tagsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
  },
  tag: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  tagText: {
    fontSize: 11,
    fontWeight: "600",
  },
});
