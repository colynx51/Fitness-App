import { Stack } from 'expo-router';
import { COLORS } from '../constants/colors';

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: COLORS.white },
        headerTintColor: COLORS.primary,
        headerTitleStyle: {
          fontWeight: '800',
          color: COLORS.textPrimary,
        },
        headerShadowVisible: false,
        contentStyle: { backgroundColor: COLORS.background },
      }}
    >
      <Stack.Screen
        name="index"
        options={{ title: 'Workouts', headerShown: false }}
      />
      <Stack.Screen
        name="details"
        options={{
          title: 'Workout Details',
          headerBackTitle: 'Back',
        }}
      />
    </Stack>
  );
}
