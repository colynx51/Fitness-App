export type Workout = {
  id: string;
  title: string;
  category: string;
  duration: number;
  calories: number;
  difficulty: string;
  exercises: number;
  description: string;
  image: any;
};

export const WORKOUTS: Workout[] = [
  {
    id: '1',
    title: 'Full Body Workout',
    category: 'Gym',
    duration: 45,
    calories: 420,
    difficulty: 'Intermediate',
    exercises: 8,
    description:
      'A complete full body workout targeting all major muscle groups. Perfect for building strength and endurance. This session combines compound movements with isolation exercises for maximum results.',
    image: require('../assets/workout1.png'),
  },
  {
    id: '2',
    title: 'Morning Squatting',
    category: 'Cardio',
    duration: 30,
    calories: 310,
    difficulty: 'Easy',
    exercises: 1,
    description:
      'Start your day with an energizing morning run. This cardio session is designed to boost your metabolism and improve cardiovascular health. Great for beginners and experienced runners alike.',
    image: require('../assets/workout2.png'),
  },
  {
    id: '3',
    title: 'Lower Body Strength',
    category: 'Gym',
    duration: 50,
    calories: 380,
    difficulty: 'Hard',
    exercises: 6,
    description:
      'Focus on building powerful legs and glutes with this intense lower body session. Includes squats, lunges, deadlifts and more compound movements to maximize muscle activation.',
    image: require('../assets/workout3.png'),
  },
  {
    id: '4',
    title: 'Yoga Flow',
    category: 'Yoga',
    duration: 35,
    calories: 180,
    difficulty: 'Easy',
    exercises: 12,
    description:
      'A calming yoga flow designed to improve flexibility, balance, and mindfulness. This session takes you through a series of poses that stretch and strengthen your entire body.',
    image: require('../assets/workout4.png'),
  },
  {
    id: '5',
    title: 'Outdoor Stretching',
    category: 'Cardio',
    duration: 60,
    calories: 540,
    difficulty: 'Intermediate',
    exercises: 1,
    description:
      'Take your fitness outdoors with this cycling session. Build leg strength and cardiovascular endurance while enjoying the fresh air. Suitable for all cycling levels.',
    image: require('../assets/workout5.png'),
  },
  {
    id: '6',
    title: 'Upper Body Blast',
    category: 'Gym',
    duration: 40,
    calories: 350,
    difficulty: 'Hard',
    exercises: 7,
    description:
      'Sculpt your arms, chest, shoulders and back with this targeted upper body workout. This high-intensity session will push your limits and help you build serious upper body strength.',
    image: require('../assets/workout6.png'),
  },
];
