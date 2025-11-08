import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { StorageService } from '../services/storage';
import { FormSubmission } from '../types/form';

export default function Reports() {
  const router = useRouter();
  const [submissions, setSubmissions] = useState<FormSubmission[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSubmissions();
  }, []);

  // Reload submissions when screen comes into focus
  useFocusEffect(
    React.useCallback(() => {
      loadSubmissions();
    }, [])
  );

  const loadSubmissions = async () => {
    try {
      setLoading(true);
      const data = await StorageService.getAllSubmissions();
      console.log('Loaded submissions:', data.length);
      // Sort by date, newest first
      data.sort((a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime());
      setSubmissions(data);
    } catch (error) {
      console.error('Error loading submissions:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const handleDeleteSubmission = (submissionId: string) => {
    Alert.alert(
      'Delete Submission',
      'Are you sure you want to delete this submission? This action cannot be undone.',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              console.log('Starting delete operation for:', submissionId);
              await StorageService.deleteSubmission(submissionId);
              console.log('Delete completed, reloading...');
              // Reload submissions to reflect the changes
              await loadSubmissions();
              console.log('Reload completed');
            } catch (error) {
              console.error('Error deleting submission:', error);
              Alert.alert('Error', 'Failed to delete submission');
            }
          },
        },
      ]
    );
  };

  const handleClearAll = () => {
    if (submissions.length === 0) {
      Alert.alert('No Data', 'There are no submissions to clear.');
      return;
    }

    Alert.alert(
      'Clear All Submissions',
      `Are you sure you want to delete all ${submissions.length} submission${submissions.length !== 1 ? 's' : ''}? This action cannot be undone.`,
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete All',
          style: 'destructive',
          onPress: async () => {
            try {
              console.log('Starting clear all operation');
              // Clear all submissions at once
              await StorageService.clearAllSubmissions();
              console.log('Clear completed, reloading...');
              // Reload to show empty state
              await loadSubmissions();
              console.log('Reload completed');
            } catch (error) {
              console.error('Error clearing submissions:', error);
              Alert.alert('Error', 'Failed to clear submissions');
            }
          },
        },
      ]
    );
  };

  const renderSubmissionItem = ({ item }: { item: FormSubmission }) => (
    <View style={styles.submissionCard}>
      <TouchableOpacity
        style={styles.submissionContent}
        onPress={() => router.push(`/report-detail?id=${item.id}`)}
      >
        <View style={styles.submissionHeader}>
          <Text style={styles.submissionId}>Submission #{item.id}</Text>
          {item.synced && <Text style={styles.syncedBadge}>✓ Synced</Text>}
          {!item.synced && <Text style={styles.unsyncedBadge}>⊗ Not Synced</Text>}
        </View>
        <Text style={styles.submissionDate}>{formatDate(item.submittedAt)}</Text>
        <Text style={styles.submissionAnswers}>
          {item.answers.length} question{item.answers.length !== 1 ? 's' : ''} answered
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => handleDeleteSubmission(item.id)}
      >
        <Text style={styles.deleteButtonText}>🗑️ Delete</Text>
      </TouchableOpacity>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>All Reports</Text>
      </View>

      {submissions.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No submissions yet</Text>
          <Text style={styles.emptySubtext}>
            Complete a form to see it here
          </Text>
        </View>
      ) : (
        <>
          <FlatList
            data={submissions}
            renderItem={renderSubmissionItem}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
          />
          <View style={styles.footer}>
            <TouchableOpacity
              style={styles.clearAllButton}
              onPress={handleClearAll}
            >
              <Text style={styles.clearAllButtonText}>
                🗑️ Clear All Submissions ({submissions.length})
              </Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    padding: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  backButton: {
    marginBottom: 8,
  },
  backButtonText: {
    fontSize: 16,
    color: '#007AFF',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  listContent: {
    padding: 20,
    paddingBottom: 100,
  },
  submissionCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    overflow: 'hidden',
  },
  submissionContent: {
    padding: 16,
  },
  submissionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  submissionId: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  syncedBadge: {
    fontSize: 12,
    color: '#4CAF50',
    fontWeight: '600',
  },
  unsyncedBadge: {
    fontSize: 12,
    color: '#FF9800',
    fontWeight: '600',
  },
  submissionDate: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  submissionAnswers: {
    fontSize: 14,
    color: '#999',
  },
  deleteButton: {
    backgroundColor: '#FFEBEE',
    padding: 12,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#FFCDD2',
  },
  deleteButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#D32F2F',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
  },
  clearAllButton: {
    backgroundColor: '#D32F2F',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  clearAllButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#999',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 16,
    color: '#bbb',
  },
});
