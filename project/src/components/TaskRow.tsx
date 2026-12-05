import { Pressable, StyleSheet, Text, View } from 'react-native';

type Props = {
  title: string;
  subject: string;
  kind: 'devoir' | 'examen';
  done: boolean;
  onToggle: () => void;
  onRemove: () => void;
};

export function TaskRow({ title, subject, kind, done, onToggle, onRemove }: Props) {
  return (
    <View style={styles.row}>
      <Pressable
        style={styles.main}
        onPress={onToggle}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: done }}
      >
        <Text style={styles.check}>{done ? '☑' : '☐'}</Text>
        <View style={styles.texts}>
          <Text style={[styles.title, done && styles.done]}>{title}</Text>
          <Text style={styles.subject}>{subject}</Text>
        </View>
        <Text style={[styles.badge, kind === 'examen' ? styles.exam : styles.homework]}>
          {kind === 'examen' ? 'Examen' : 'Devoir'}
        </Text>
      </Pressable>
      <Pressable onPress={onRemove} hitSlop={8} accessibilityRole="button">
        <Text style={styles.remove}>Supprimer</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#ccc',
  },
  main: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 12 },
  check: { fontSize: 22 },
  texts: { flex: 1 },
  title: { fontSize: 16, fontWeight: '600' },
  done: { textDecorationLine: 'line-through', color: '#888' },
  subject: { fontSize: 13, color: '#666' },
  badge: { fontSize: 12, fontWeight: '700', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 10, overflow: 'hidden' },
  exam: { backgroundColor: '#fde2e1', color: '#b42318' },
  homework: { backgroundColor: '#e0ecff', color: '#1d4ed8' },
  remove: { color: '#c0392b', fontWeight: '600' },
});
