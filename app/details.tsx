import { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '@/constants/colors';
import { WORKOUTS } from '@/constants/workouts';

export default function WorkoutDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const workout = WORKOUTS.find((w) => w.id === id);

  const [isCompleted, setIsCompleted] = useState(false);

  if (!workout) {
    return (
      <View style={styles.notFound}>
        <Text>Workout not found.</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Hero Image ── */}
        <View style={styles.imageContainer}>
          <Image
            source={workout.image}
            style={styles.image}
            resizeMode="center"
          />
          <View style={styles.overlay} />

          {/* Overlay Info */}
          <View style={styles.imageInfo}>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{workout.category}</Text>
            </View>
            <Text style={styles.imageTitle}>{workout.title}</Text>
          </View>
        </View>

        {/* ── Stats Row ── */}
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Ionicons name="time" size={22} color={COLORS.primary} />
            <Text style={styles.statValue}>{workout.duration}</Text>
            <Text style={styles.statLabel}>Minutes</Text>
          </View>
          <View style={styles.statCard}>
            <Ionicons name="flame" size={22} color={COLORS.primary} />
            <Text style={styles.statValue}>{workout.calories}</Text>
            <Text style={styles.statLabel}>Kcal</Text>
          </View>
          <View style={styles.statCard}>
            <Ionicons name="barbell" size={22} color={COLORS.primary} />
            <Text style={styles.statValue}>{workout.exercises}</Text>
            <Text style={styles.statLabel}>Exercises</Text>
          </View>
          <View style={styles.statCard}>
            <Ionicons name="trending-up" size={22} color={COLORS.primary} />
            <Text style={styles.statValue} numberOfLines={1}>
              {workout.difficulty}
            </Text>
            <Text style={styles.statLabel}>Level</Text>
          </View>
        </View>

        {/* ── Description ── */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About this Workout</Text>
          <Text style={styles.description}>{workout.description}</Text>
        </View>

        {/* ── What's Included ── */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>What&#39;s Included</Text>
          {[
            'Warm-up routine (5 min)',
            `${workout.exercises} guided exercises`,
            'Rest timers between sets',
            'Cool-down stretches (5 min)',
            'Progress tracking',
          ].map((item, i) => (
            <View key={i} style={styles.includeRow}>
              <View style={styles.checkCircle}>
                <Ionicons name="checkmark" size={12} color={COLORS.white} />
              </View>
              <Text style={styles.includeText}>{item}</Text>
            </View>
          ))}
        </View>

        {/* ── Start / Completed Button ── */}
        <TouchableOpacity
          style={[
            styles.startBtn,
            isCompleted && styles.completedBtn,
          ]}
          onPress={() => setIsCompleted((prev) => !prev)}
          activeOpacity={0.85}
        >
          <Ionicons
            name={isCompleted ? 'checkmark-circle' : 'play-circle'}
            size={22}
            color={COLORS.white}
          />
          <Text style={styles.startBtnText}>
            {isCompleted ? 'Completed' : 'Start Workout'}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.background },
  scroll: { flex: 1 },
  content: { paddingBottom: 40 },
  notFound: { flex: 1, alignItems: 'center', justifyContent: 'center' },

  // Hero
  imageContainer: {
    width: '100%',
    height: 280,
    position: 'relative',
  },
  image: { width: '100%', height: '100%' },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.35)',
  },
  imageInfo: {
    position: 'absolute',
    bottom: 20,
    left: 20,
  },
  badge: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
    alignSelf: 'flex-start',
    marginBottom: 8,
  },
  badgeText: { color: COLORS.white, fontSize: 11, fontWeight: '700' },
  imageTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.white,
  },

  // Stats
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 16,
    backgroundColor: COLORS.primaryLight,
    marginHorizontal: 20,
    marginTop: 20,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.primaryMid,
  },
  statCard: { alignItems: 'center', gap: 4 },
  statValue: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.textPrimary,
    maxWidth: 70,
    textAlign: 'center',
  },
  statLabel: { fontSize: 11, color: COLORS.textSecondary },

  // Section
  section: {
    paddingHorizontal: 20,
    paddingTop: 24,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginBottom: 10,
  },
  description: {
    fontSize: 14,
    color: COLORS.textSecondary,
    lineHeight: 22,
  },
  includeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 7,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  checkCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  includeText: {
    fontSize: 14,
    color: COLORS.textPrimary,
    fontWeight: '500',
  },

  // Button
  startBtn: {
    backgroundColor: COLORS.primary,
    marginHorizontal: 20,
    marginTop: 28,
    borderRadius: 16,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    elevation: 4,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
  },
  completedBtn: {
    backgroundColor: COLORS.success,
    shadowColor: COLORS.success,
  },
  startBtnText: {
    color: COLORS.white,
    fontSize: 17,
    fontWeight: '800',
  },
});
