import { Stack } from 'expo-router';
import { SQLiteProvider } from 'expo-sqlite';
import { migrateDbIfNeeded } from '@/db/migrations';

export default function RootLayout() {
  return (
    <SQLiteProvider databaseName="dirassa.db" onInit={migrateDbIfNeeded}>
      <Stack>
        <Stack.Screen name="index" options={{ title: 'Mes échéances' }} />
      </Stack>
    </SQLiteProvider>
  );
}
