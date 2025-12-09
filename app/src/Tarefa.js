import React from "react";
import { Text, View, StyleSheet, TouchableOpacity } from "react-native";
import { FontAwesome } from '@expo/vector-icons';

export default function Tarefa({ data, deleteItem }) {
  return (
    <View style={styles.container}>
        <TouchableOpacity onPress={deleteItem}>
            <FontAwesome name="trash" size={24} color="#ffb300" />
        </TouchableOpacity>
        <Text style={styles.text}>{data.item}</Text>
        <TouchableOpacity>
            <FontAwesome name="star-o" size={24} color="#ffb300" />
        </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#1f1e25',
    padding: 15,
    borderRadius: 7,
    marginBottom: 10,
    marginTop: 10,
  },
  text: {
    color: '#fff',
    fontSize: 16,
  },
});