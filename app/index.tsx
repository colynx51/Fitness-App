import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '@/constants/colors';
import { WORKOUTS } from '@/constants/workouts';
import WorkoutCard from '../components/WorkoutCard';

export default function WorkoutListScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Header ── */}
        <View style={styles.header}>
          <View>
            <Text style={styles.date}>Thursday, 08 July</Text>
            <Text style={styles.heading}>My Workouts</Text>
          </View>
          <TouchableOpacity style={styles.avatarContainer}>
            <Ionicons name="person-circle-outline" size={42} color={COLORS.primary} />
          </TouchableOpacity>
        </View>

        {/* ── Summary Bar ── */}
        <View style={styles.summaryBar}>
          <View style={styles.summaryItem}>
            <Ionicons name="flame" size={18} color={COLORS.primary} />
            <Text style={styles.summaryValue}>1,883</Text>
            <Text style={styles.summaryLabel}>Kcal</Text>
          </View>
          <View style={styles.summaryDivider} />
          <View style={styles.summaryItem}>
            <Ionicons name="footsteps" size={18} color={COLORS.primary} />
            <Text style={styles.summaryValue}>9,832</Text>
            <Text style={styles.summaryLabel}>Steps</Text>
          </View>
          <View style={styles.summaryDivider} />
          <View style={styles.summaryItem}>
            <Ionicons name="barbell" size={18} color={COLORS.primary} />
            <Text style={styles.summaryValue}>1,248</Text>
            <Text style={styles.summaryLabel}>Reps</Text>
          </View>
        </View>

        {/* ── Section Title ── */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent Plans</Text>
          <TouchableOpacity>
            <Text style={styles.seeAll}>See All</Text>
          </TouchableOpacity>
        </View>

        {/* ── Workout Cards ── */}
        {WORKOUTS.map((workout) => (
          <WorkoutCard
            key={workout.id}
            workout={workout}
            onPress={() =>
              router.push({
                pathname: '/details',
                params: { id: workout.id },
              })
            }
          />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scroll: { flex: 1 },
  content: {
    padding: 20,
    paddingBottom: 40,
  },

  // Header
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  date: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginBottom: 2,
  },
  heading: {
    fontSize: 26,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  avatarContainer: {
    padding: 2,
  },

  // Summary Bar
  summaryBar: {
    backgroundColor: COLORS.primaryLight,
    borderRadius: 18,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: COLORS.primaryMid,
  },
  summaryItem: {
    alignItems: 'center',
    gap: 2,
  },
  summaryValue: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  summaryLabel: {
    fontSize: 11,
    color: COLORS.textSecondary,
  },
  summaryDivider: {
    width: 1,
    height: 36,
    backgroundColor: COLORS.primaryMid,
  },

  // Section
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  seeAll: {
    fontSize: 13,
    color: COLORS.primary,
    fontWeight: '600',
  },
});
