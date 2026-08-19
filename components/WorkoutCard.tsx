import { useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../constants/colors';
import { Workout } from '../constants/workouts';

type Props = {
  workout: Workout;
  onPress: () => void;
};

export default function WorkoutCard({ workout, onPress }: Props) {
  const [isFavourite, setIsFavourite] = useState(false);

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.9}>
      {/* Image */}
      <View style={styles.imageContainer}>
        <Image source={workout.image} style={styles.image} resizeMode="contain" />

        {/* Favourite Button */}
        <TouchableOpacity
          style={styles.heartBtn}
          onPress={() => setIsFavourite((prev) => !prev)}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Ionicons
            name={isFavourite ? 'heart' : 'heart-outline'}
            size={22}
            color={isFavourite ? COLORS.heartFilled : COLORS.white}
          />
        </TouchableOpacity>

        {/* Difficulty Badge */}
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{workout.difficulty}</Text>
        </View>
      </View>

      {/* Info */}
      <View style={styles.info}>
        <Text style={styles.category}>{workout.category}</Text>
        <Text style={styles.title} numberOfLines={1}>
          {workout.title}
        </Text>

        {/* Stats Row */}
        <View style={styles.statsRow}>
          <View style={styles.stat}>
            <Ionicons name="time-outline" size={14} color={COLORS.primary} />
            <Text style={styles.statText}>{workout.duration} min</Text>
          </View>
          <View style={styles.dot} />
          <View style={styles.stat}>
            <Ionicons name="flame-outline" size={14} color={COLORS.primary} />
            <Text style={styles.statText}>{workout.calories} kcal</Text>
          </View>
          <View style={styles.dot} />
          <View style={styles.stat}>
            <Ionicons name="barbell-outline" size={14} color={COLORS.primary} />
            <Text style={styles.statText}>{workout.exercises} exercises</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    marginBottom: 16,
    overflow: 'hidden',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  imageContainer: {
    width: '100%',
    height: 180,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  heartBtn: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: 'rgba(0,0,0,0.3)',
    borderRadius: 20,
    padding: 6,
  },
  badge: {
    position: 'absolute',
    bottom: 12,
    left: 12,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  badgeText: {
    color: COLORS.white,
    fontSize: 11,
    fontWeight: '700',
  },
  info: {
    padding: 14,
  },
  category: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.primary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  title: {
    fontSize: 17,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginBottom: 10,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  stat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statText: {
    fontSize: 12,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  dot: {
    width: 3,
    height: 3,
    borderRadius: 2,
    backgroundColor: COLORS.textLight,
  },
});
