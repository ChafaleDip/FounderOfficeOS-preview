import React, {useCallback, useEffect, useState} from 'react';
import {View, Text, StyleSheet, Pressable, FlatList, TextInput, RefreshControl, ActivityIndicator} from 'react-native';
import {fetchTasks, createTask, updateTaskStatus, AppUser} from '../services/api';

export function TasksScreen({user}: {user: AppUser}) {
  const [tasks, setTasks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [title, setTitle] = useState('');
  const [creating, setCreating] = useState(false);

  const load = useCallback(async () => {
    try {
      setTasks(await fetchTasks());
    } catch (e) {
      console.warn('Failed to load tasks', e);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  async function addTask() {
    if (!title.trim()) return;
    setCreating(true);
    try {
      await createTask({title: title.trim(), assigneeId: user.id, createdBy: user.id});
      setTitle('');
      await load();
    } catch (e) {
      console.warn('Failed to create task', e);
    } finally {
      setCreating(false);
    }
  }

  async function toggleDone(task: any) {
    const next = task.status === 'COMPLETED' ? 'OPEN' : 'COMPLETED';
    try {
      await updateTaskStatus(task.id, next);
      await load();
    } catch (e) {
      console.warn('Failed to update task', e);
    }
  }

  return (
    <View style={styles.root}>
      <Text style={styles.title}>Tasks</Text>

      <View style={styles.addRow}>
        <TextInput
          style={styles.input}
          value={title}
          onChangeText={setTitle}
          placeholder="New task title"
          onSubmitEditing={addTask}
        />
        <Pressable style={styles.addBtn} onPress={addTask} disabled={creating}>
          {creating ? <ActivityIndicator color="#FFF" size="small" /> : <Text style={styles.addBtnText}>Add</Text>}
        </Pressable>
      </View>

      {loading ? (
        <ActivityIndicator style={{marginTop: 30}} />
      ) : (
        <FlatList
          data={tasks}
          keyExtractor={item => item.id}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); load(); }} />}
          ListEmptyComponent={<Text style={styles.empty}>No tasks yet — add one above.</Text>}
          renderItem={({item}) => (
            <View style={styles.card}>
              <View style={styles.row}>
                <Text style={styles.task}>{item.title}</Text>
                <Text style={styles.status}>{item.status}</Text>
              </View>
              <Text style={styles.meta}>Priority: {item.priority}</Text>
              <Pressable style={styles.action} onPress={() => toggleDone(item)}>
                <Text style={styles.actionText}>{item.status === 'COMPLETED' ? 'Reopen' : 'Mark done'}</Text>
              </Pressable>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {flex: 1, padding: 20, backgroundColor: '#F7F8FA'},
  title: {fontSize: 28, fontWeight: '700', marginBottom: 16},
  addRow: {flexDirection: 'row', gap: 8, marginBottom: 20},
  input: {flex: 1, backgroundColor: '#FFF', borderRadius: 10, padding: 12},
  addBtn: {backgroundColor: '#111', paddingHorizontal: 18, borderRadius: 10, justifyContent: 'center'},
  addBtnText: {color: '#FFF', fontWeight: '700'},
  card: {backgroundColor: '#FFF', padding: 16, borderRadius: 14, marginBottom: 10},
  row: {flexDirection: 'row', justifyContent: 'space-between', gap: 10},
  task: {fontSize: 16, fontWeight: '600', flex: 1},
  status: {fontSize: 11, fontWeight: '700'},
  meta: {marginTop: 7, color: '#777'},
  action: {marginTop: 12, backgroundColor: '#111', padding: 10, borderRadius: 9, alignItems: 'center'},
  actionText: {color: '#FFF', fontWeight: '600'},
  empty: {color: '#999', textAlign: 'center', marginTop: 30},
});
