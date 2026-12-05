import { useState } from 'react';
import { Button, FlatList, StyleSheet, Text, TextInput, View } from 'react-native';
import { useTasks, type TaskKind } from '@/features/tasks/useTasks';
import { TaskRow } from '@/components/TaskRow';

export default function TasksScreen() {
  const { tasks, add, toggle, remove } = useTasks();
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('');
  const [kind, setKind] = useState<TaskKind>('devoir');
  const canSubmit = title.trim().length > 0 && subject.trim().length > 0;

  async function onAdd() {
    if (!canSubmit) return;
    await add({ title: title.trim(), subject: subject.trim(), kind, status: 'todo' });
    setTitle('');
    setSubject('');
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Dirassa</Text>
      <TextInput style={styles.input} placeholder="Titre" value={title} onChangeText={setTitle} />
      <TextInput style={styles.input} placeholder="Matière" value={subject} onChangeText={setSubject} />
      <View style={styles.kinds}>
        <View style={styles.kind}>
          <Button title="Devoir" color={kind === 'devoir' ? '#1d4ed8' : '#9ca3af'} onPress={() => setKind('devoir')} />
        </View>
        <View style={styles.kind}>
          <Button title="Examen" color={kind === 'examen' ? '#b42318' : '#9ca3af'} onPress={() => setKind('examen')} />
        </View>
      </View>
      <Button title="Ajouter" onPress={onAdd} disabled={!canSubmit} />
      <FlatList
        data={tasks}
        keyExtractor={(item) => String(item.id)}
        ListEmptyComponent={<Text style={styles.empty}>Aucune échéance pour le moment.</Text>}
        renderItem={({ item }) => (
          <TaskRow
            title={item.title}
            subject={item.subject}
            kind={item.kind}
            done={item.status === 'done'}
            onToggle={() => toggle(item)}
            onRemove={() => remove(item.id)}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 8 },
  title: { fontSize: 24, fontWeight: '700' },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10 },
  kinds: { flexDirection: 'row', gap: 8 },
  kind: { flex: 1 },
  empty: { textAlign: 'center', color: '#888', marginTop: 24 },
});
