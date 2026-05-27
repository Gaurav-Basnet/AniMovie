import { useFetchDetailsById } from "@/hooks/fetchDetailsById";
import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import * as WebBrowser from "expo-web-browser";
import {
  ActivityIndicator,
  Dimensions,
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Colors from "../../constants/Colors";

const { width } = Dimensions.get("window");

const GENRE_COLORS: Record<string, { bg: string; text: string }> = {
  Action: { bg: "#500724", text: "#f9a8d4" },
  Adventure: { bg: "#083344", text: "#67e8f9" },
  Drama: { bg: "#312e81", text: "#c4b5fd" },
  Fantasy: { bg: "#312e81", text: "#c4b5fd" },
  "Sci-Fi": { bg: "#083344", text: "#67e8f9" },
  Comedy: { bg: "#451a03", text: "#fcd34d" },
  Romance: { bg: "#500724", text: "#f9a8d4" },
  Supernatural: { bg: "#312e81", text: "#c4b5fd" },
  Mystery: { bg: "#1e293b", text: "#94a3b8" },
  Suspense: { bg: "#1e293b", text: "#94a3b8" },
  default: { bg: "#1e293b", text: "#94a3b8" },
};

function BackButton() {
  const router = useRouter();
  return (
    <TouchableOpacity
      onPress={() => router.replace("/feed")}
      activeOpacity={0.7}
      style={styles.backBtn}
    >
      <Text style={styles.backArrow}>‹</Text>
    </TouchableOpacity>
  );
}

function GenreBadge({ label }: { label: string }) {
  const c = GENRE_COLORS[label] ?? GENRE_COLORS.default;
  return (
    <View style={[styles.badge, { backgroundColor: c.bg }]}>
      <Text style={[styles.badgeText, { color: c.text }]}>{label}</Text>
    </View>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

function StatCard({
  label,
  value,
  color,
}: {
  label: string;
  value: string;
  color: string;
}) {
  return (
    <View style={styles.statCard}>
      <Text style={[styles.statValue, { color }]}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

function ScoreBar({
  label,
  value,
  max = 10,
  color,
}: {
  label: string;
  value: number;
  max?: number;
  color: string;
}) {
  const pct = Math.min(1, value / max);
  return (
    <View style={styles.scoreBarWrap}>
      <View style={styles.scoreBarHeader}>
        <Text style={styles.scoreBarLabel}>{label}</Text>
        <Text style={[styles.scoreBarValue, { color }]}>
          {value.toFixed(2)}
        </Text>
      </View>
      <View style={styles.scoreBarTrack}>
        <View
          style={[
            styles.scoreBarFill,
            { width: `${pct * 100}%`, backgroundColor: color },
          ]}
        />
      </View>
    </View>
  );
}

function TrailerPlayer({ url }: { url: string }) {
  const cleanUrl = `https://www.youtube.com/watch?v=${url.split("/embed/")[1]?.split("?")[0]}`;

  return (
    <View style={styles.card}>
      <Text style={styles.sectionTitle}>TRAILER</Text>
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => WebBrowser.openBrowserAsync(cleanUrl)}
        style={styles.trailerBtn}
      >
        <Text style={styles.trailerBtnText}>▶ Watch Trailer</Text>
      </TouchableOpacity>
    </View>
  );
}

export default function Details() {
  const { id } = useLocalSearchParams();
  const paramid = id as string;
  const { data, loading, error } = useFetchDetailsById(paramid);

  if (loading) {
    return (
      <View style={styles.centered}>
        <StatusBar barStyle="light-content" />
        <BackButton />
        <ActivityIndicator size="large" color={Colors.primary} />
        <Text style={styles.loadingText}>Loading anime...</Text>
      </View>
    );
  }

  if (error || !data) {
    return (
      <View style={styles.centered}>
        <StatusBar barStyle="light-content" />
        <BackButton />
        <Text style={styles.errorEmoji}>⚠️</Text>
        <Text style={styles.errorText}>Failed to load anime details.</Text>
        <Text style={styles.errorSub}>{String(error ?? "Unknown error")}</Text>
      </View>
    );
  }

  const coverImage =
    data?.images?.webp?.large_image_url ?? data?.images?.jpg?.large_image_url;
  const title = data?.title_english ?? data?.title ?? "Unknown Title";
  const titleJP = data?.title_japanese ?? "";
  const score = data?.score ?? 0;
  const rank = data?.rank ?? "—";
  const popularity = data?.popularity ?? "—";
  const members = data?.members ?? 0;
  const favorites = data?.favorites ?? 0;
  const episodes = data?.episodes ?? null;
  const status = data?.status ?? "—";
  const aired = data?.aired?.string ?? "—";
  const rating = data?.rating ?? "—";
  const type = data?.type ?? "—";
  const synopsis = data?.synopsis ?? "No synopsis available.";
  const genres = (data?.genres ?? []).map((g: { name: string }) => g.name);
  const studios =
    (data?.studios ?? []).map((s: { name: string }) => s.name).join(", ") ||
    "—";
  const demographics =
    (data?.demographics ?? [])
      .map((d: { name: string }) => d.name)
      .join(", ") || "—";

  const isAiring = status === "Currently Airing";
  const communityLove =
    members > 0 ? Math.min(10, (favorites / members) * 1000) : 0;
  const popularityScore = Math.max(
    0,
    10 - Math.log10(typeof popularity === "number" ? popularity : 1),
  );
  const trailerUrl = data?.trailer?.embed_url
    ? data.trailer.embed_url
        .replace("youtube-nocookie.com", "youtube.com")
        .replace(/\?([^?]*)\?/, "") // fix double ? → &
        .replace("autoplay=1", "autoplay=0") // disable autoplay
        .concat("&playsinline=1")
    : null;
  console.log("Trailer URL:", trailerUrl);
  return (
    <View style={styles.root}>
      <StatusBar
        barStyle="light-content"
        translucent
        backgroundColor="transparent"
      />
      <ScrollView
        style={styles.scroll}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* ── Hero Banner ── */}
        <View style={styles.heroWrap}>
          {coverImage ? (
            <Image
              source={{ uri: coverImage }}
              style={styles.heroBg}
              blurRadius={8}
            />
          ) : (
            <View
              style={[styles.heroBg, { backgroundColor: Colors.surface }]}
            />
          )}
          <LinearGradient
            colors={["transparent", Colors.background]}
            style={styles.heroGradient}
          />

          {/* Back button — top left */}
          <BackButton />

          {/* Rank badge — top right */}
          <View style={styles.rankBadge}>
            <Text style={styles.rankLabel}>RANK</Text>
            <Text style={styles.rankValue}>#{rank}</Text>
          </View>
        </View>

        {/* ── Content ── */}
        <View style={styles.content}>
          {/* Cover + Title */}
          <View style={styles.titleRow}>
            {coverImage ? (
              <Image source={{ uri: coverImage }} style={styles.poster} />
            ) : (
              <View
                style={[styles.poster, { backgroundColor: Colors.surface }]}
              />
            )}
            <View style={styles.titleBlock}>
              {titleJP ? (
                <Text style={styles.titleJP} numberOfLines={2}>
                  {titleJP}
                </Text>
              ) : null}
              <Text style={styles.titleEN} numberOfLines={3}>
                {title}
              </Text>
              <View style={styles.badgeRow}>
                {genres.slice(0, 4).map((g: string) => (
                  <GenreBadge key={g} label={g} />
                ))}
                <GenreBadge label={type} />
              </View>
              <View style={styles.statusRow}>
                <View
                  style={[
                    styles.statusDot,
                    {
                      backgroundColor: isAiring ? Colors.success : Colors.gray,
                      shadowColor: isAiring ? Colors.success : "transparent",
                      shadowOpacity: 0.9,
                      shadowRadius: 6,
                    },
                  ]}
                />
                <Text
                  style={[
                    styles.statusText,
                    { color: isAiring ? Colors.success : Colors.gray },
                  ]}
                >
                  {status}
                </Text>
              </View>
            </View>
          </View>

          {/* Stats */}
          <View style={styles.statsRow}>
            <StatCard
              label="Score"
              value={score.toFixed(2)}
              color={Colors.primary}
            />
            <StatCard
              label="Members"
              value={members.toLocaleString()}
              color={Colors.accent}
            />
            <StatCard
              label="Favorites"
              value={favorites.toLocaleString()}
              color={Colors.secondary}
            />
            <StatCard
              label="Popularity"
              value={`#${popularity}`}
              color="#FBBF24"
            />
          </View>

          {trailerUrl && <TrailerPlayer url={trailerUrl} />}

          {/* Synopsis */}
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>SYNOPSIS</Text>
            <Text style={styles.synopsisText}>{synopsis}</Text>
          </View>

          {/* Details */}
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>DETAILS</Text>
            <InfoRow label="Aired" value={aired} />
            <InfoRow
              label="Episodes"
              value={episodes ? `${episodes} eps` : "Ongoing"}
            />
            <InfoRow label="Rating" value={rating} />
            <InfoRow label="Studio" value={studios} />
            <InfoRow label="Demographic" value={demographics} />
          </View>

          {/* Score Breakdown */}
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>SCORE BREAKDOWN</Text>
            <ScoreBar
              label="Overall Score"
              value={score}
              max={10}
              color={Colors.primary}
            />
            <ScoreBar
              label="Popularity Index"
              value={popularityScore}
              max={10}
              color={Colors.accent}
            />
            <ScoreBar
              label="Community Love"
              value={communityLove}
              max={10}
              color={Colors.secondary}
            />
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.background },
  scroll: { flex: 1 },
  scrollContent: { paddingBottom: 48 },

  // Loading / Error
  centered: {
    flex: 1,
    backgroundColor: Colors.background,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
  loadingText: {
    color: Colors.gray,
    fontSize: 20,
    fontWeight: "600",
    marginTop: 12,
  },
  errorEmoji: { fontSize: 36 },
  errorText: { color: Colors.text, fontSize: 16, fontWeight: "700" },
  errorSub: {
    color: Colors.gray,
    fontSize: 20,
    textAlign: "center",
    paddingHorizontal: 32,
  },

  // Back button
  backBtn: {
    position: "absolute",
    top: 48,
    left: 16,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "rgba(0,0,0,0.55)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 10,
  },
  backArrow: {
    color: Colors.text,
    fontSize: 35,
    lineHeight: 30,
    fontWeight: "300",
    marginTop: -2,
  },

  // Hero
  heroWrap: { height: 220, position: "relative", overflow: "hidden" },
  heroBg: { width: "100%", height: "100%", position: "absolute" },
  heroGradient: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 120,
  },
  rankBadge: {
    position: "absolute",
    top: 48,
    right: 16,
    backgroundColor: "rgba(0,0,0,0.55)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 6,
    alignItems: "center",
  },
  rankLabel: {
    fontSize: 12,
    color: Colors.gray,
    letterSpacing: 2,
    fontWeight: "700",
  },
  rankValue: {
    fontSize: 22,
    fontWeight: "800",
    color: Colors.primary,
    lineHeight: 26,
  },

  // Content
  content: { paddingHorizontal: 20, marginTop: -52 },
  titleRow: { flexDirection: "row", gap: 16, marginBottom: 20 },
  poster: {
    width: 90,
    height: 128,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "rgba(139,92,246,0.5)",
    shadowColor: Colors.primary,
    shadowOpacity: 0.5,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    flexShrink: 0,
  },
  titleBlock: { flex: 1, justifyContent: "flex-end", paddingBottom: 2 },
  titleJP: { fontSize: 11, color: Colors.gray, marginBottom: 4 },
  titleEN: {
    fontSize: 18,
    fontWeight: "800",
    color: Colors.text,
    lineHeight: 24,
    marginBottom: 10,
  },
  badgeRow: { flexDirection: "row", flexWrap: "wrap", gap: 6, marginBottom: 8 },
  statusRow: { flexDirection: "row", alignItems: "center", gap: 6 },
  statusDot: { width: 7, height: 7, borderRadius: 4 },
  statusText: { fontSize: 12, fontWeight: "600" },

  badge: {
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 20,
    alignSelf: "flex-start",
  },
  badgeText: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 0.8,
    textTransform: "uppercase",
  },

  statsRow: { flexDirection: "row", gap: 10, marginBottom: 20 },
  statCard: {
    flex: 1,
    backgroundColor: "rgba(30,41,59,0.6)",
    borderRadius: 12,
    padding: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: Colors.border,
  },
  statValue: { fontSize: 16, fontWeight: "800" },
  statLabel: {
    fontSize: 9,
    color: Colors.gray,
    marginTop: 3,
    textTransform: "uppercase",
    letterSpacing: 0.6,
  },

  card: {
    backgroundColor: "rgba(30,41,59,0.5)",
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 10,
    color: Colors.primary,
    fontWeight: "700",
    letterSpacing: 1.5,
    marginBottom: 14,
  },

  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255,255,255,0.05)",
  },
  infoLabel: {
    fontSize: 12,
    color: Colors.gray,
    textTransform: "uppercase",
    letterSpacing: 0.6,
    flex: 1,
  },
  infoValue: {
    fontSize: 13,
    color: Colors.text,
    fontWeight: "600",
    flex: 1.5,
    textAlign: "right",
  },

  synopsisText: { fontSize: 14, color: Colors.muted, lineHeight: 22 },

  scoreBarWrap: { marginBottom: 14 },
  scoreBarHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  scoreBarLabel: { fontSize: 12, color: Colors.gray },
  scoreBarValue: { fontSize: 12, fontWeight: "700" },
  scoreBarTrack: {
    height: 5,
    borderRadius: 3,
    backgroundColor: "#1e293b",
    overflow: "hidden",
  },
  scoreBarFill: { height: "100%", borderRadius: 3 },
  trailerBtn: {
    backgroundColor: "rgba(139,92,246,0.15)",
    borderWidth: 1,
    borderColor: "rgba(139,92,246,0.4)",
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
  },
  trailerBtnText: {
    color: Colors.primary,
    fontSize: 14,
    fontWeight: "700",
    letterSpacing: 1,
  },
});
