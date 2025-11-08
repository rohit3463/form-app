import { Link } from 'expo-router';
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Index() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Form App</Text>
        <Text style={styles.subtitle}>Offline Form Data Collection</Text>

        <View style={styles.menuContainer}>
          <Link href="/new-form" asChild>
            <TouchableOpacity style={styles.menuButton}>
              <Text style={styles.menuButtonText}>📝 New Form</Text>
              <Text style={styles.menuButtonSubtext}>Create a new submission</Text>
            </TouchableOpacity>
          </Link>

          <Link href="/reports" asChild>
            <TouchableOpacity style={styles.menuButton}>
              <Text style={styles.menuButtonText}>📊 See All Reports</Text>
              <Text style={styles.menuButtonSubtext}>View all submissions</Text>
            </TouchableOpacity>
          </Link>

          <Link href="/sync" asChild>
            <TouchableOpacity style={styles.menuButton}>
              <Text style={styles.menuButtonText}>📤 Export & Share</Text>
              <Text style={styles.menuButtonSubtext}>Download or share CSV data</Text>
            </TouchableOpacity>
          </Link>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 40,
    textAlign: 'center',
  },
  menuContainer: {
    gap: 16,
  },
  menuButton: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  menuButtonText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  menuButtonSubtext: {
    fontSize: 14,
    color: '#666',
  },
});
