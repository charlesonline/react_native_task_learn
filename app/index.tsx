import React, {useState} from "react";
import { Text, View, StyleSheet, TouchableOpacity, TextInput, FlatList} from "react-native";
import {FontAwesome} from '@expo/vector-icons';
import Tarefa from "@/app/src/Tarefa";

export default function Index() {
  const [task, setTask] = useState('');
  const [listTasks, setListTasks] = useState<{ id: number; item: string }[]>([]);

  function handleAddTask() {
    if (task === '') {
      return;
    }

    const data = {
      id: Date.now(),
      item: task
    };

    setListTasks(oldTasks => [data, ...oldTasks]);
    setTask('');
  }

  function handleDeleteTask(item: String) {
    const filteredTasks = listTasks.filter(task => task.item !== item);
    setListTasks(filteredTasks);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tarefas</Text>

      <View style={styles.containerInput}>
        <TextInput
          placeholder="Digite sua tarefa"
          style={styles.input}
          value={task}
          onChangeText={(text) => setTask(text)}
        />

        <TouchableOpacity style={styles.buttonAdd} onPress={handleAddTask}>
          <FontAwesome name="plus" size={20} color="#fff" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={listTasks}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <Tarefa data={item} deleteItem={() => handleDeleteTask(item.item)} />}
        style={styles.listTasks}
      />
    </View>
  );


}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#22272e',
    paddingTop: 28,
  },
  title: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: '5%',
    paddingStart: '5%',
    marginBottom: 12,
  },
  containerInput: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingStart: '5%',
    paddingEnd: '5%',
  },
  input: {
    flex: 1,
    height: 50,
    backgroundColor: '#3e4147',
    borderRadius: 6,
    paddingHorizontal: 16,
    color: '#fff',
    fontSize: 16,
  },
  buttonAdd: {
    backgroundColor: '#2d5a00ff',
    height: 50,
    width: 50,
    borderRadius: 6,
    marginLeft: 8,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 2,
  },
  listTasks: {
    marginTop: 16,
    paddingStart: '5%',
    paddingEnd: '5%',
  },
});