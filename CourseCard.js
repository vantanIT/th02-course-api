
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function CourseCard({ course }) {
  return (
    <View style={styles.card}>
      <Text style={styles.id}>HỌC LIỆU #{course.id}</Text>

      <Text style={styles.title}>{course.title}</Text>

      <Text style={styles.description}>{course.body}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    marginBottom: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  id: {
    color: '#2563EB',
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0F172A',
    marginBottom: 8,
    textTransform: 'capitalize',
  },
  description: {
    color: '#475569',
    fontSize: 14,
    lineHeight: 21,
  },
});
