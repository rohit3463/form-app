import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  ScrollView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { File, Paths } from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import { StorageService } from '../services/storage';
import { FormSubmission, FormTemplate } from '../types/form';
import sampleFormTemplate from '../sample-form.json';

export default function ShareData() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState(false);
  const [submissions, setSubmissions] = useState<FormSubmission[]>([]);

  useEffect(() => {
    loadSubmissions();
  }, []);

  const loadSubmissions = async () => {
    try {
      const data = await StorageService.getAllSubmissions();
      setSubmissions(data);
    } catch (error) {
      console.error('Error loading submissions:', error);
    } finally {
      setLoading(false);
    }
  };

  const generateCSV = (): string => {
    if (submissions.length === 0) {
      return '';
    }

    const formTemplate = sampleFormTemplate as FormTemplate;
    
    // Helper function to escape CSV fields
    const escapeCSV = (field: string): string => {
      // If field contains comma, quotes, or newline, wrap in quotes and escape internal quotes
      if (field.includes(',') || field.includes('"') || field.includes('\n')) {
        return `"${field.replace(/"/g, '""')}"`;
      }
      return field;
    };

    // CSV headers
    const headers = ['Submission ID', 'Submitted At', 'Question Number', 'Question Text', 'Selected Answer(s)', 'Additional Information'];
    
    // CSV rows
    const rows: string[] = [headers.join(',')];

    submissions.forEach(submission => {
      submission.answers.forEach(answer => {
        // Find the question text from the template
        const question = formTemplate.questions.find(q => q.questionNumber === answer.questionNumber);
        const questionText = question ? question.questionText : `Question ${answer.questionNumber}`;
        
        // Join selected options
        const selectedOptions = answer.selectedOptions.join('; ');
        
        // Format additional inputs
        const additionalInfo = answer.additionalInputs 
          ? Object.entries(answer.additionalInputs)
              .map(([key, value]) => `${key}: ${value}`)
              .join('; ')
          : '';

        const row = [
          escapeCSV(submission.id),
          escapeCSV(new Date(submission.submittedAt).toLocaleString()),
          escapeCSV(answer.questionNumber.toString()),
          escapeCSV(questionText),
          escapeCSV(selectedOptions),
          escapeCSV(additionalInfo),
        ];
        
        rows.push(row.join(','));
      });
    });

    return rows.join('\n');
  };

  const handleExportWeb = () => {
    if (submissions.length === 0) {
      Alert.alert('No Data', 'There are no submissions to export.');
      return;
    }

    try {
      const csvContent = generateCSV();
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');
      const url = URL.createObjectURL(blob);
      
      link.setAttribute('href', url);
      link.setAttribute('download', `form_submissions_${Date.now()}.csv`);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      Alert.alert('Success', 'CSV file downloaded successfully!');
    } catch (error) {
      Alert.alert('Error', 'Failed to download CSV file.');
      console.error('Export error:', error);
    }
  };

  const handleExportMobile = async () => {
    if (submissions.length === 0) {
      Alert.alert('No Data', 'There are no submissions to export.');
      return;
    }

    setExporting(true);
    try {
      const csvContent = generateCSV();
      const fileName = `form_submissions_${Date.now()}.csv`;
      
      // Create file using new File API
      const file = new File(Paths.cache, fileName);
      
      // Write CSV content to file
      await file.write(csvContent);

      // Check if sharing is available
      const isAvailable = await Sharing.isAvailableAsync();
      
      if (isAvailable) {
        await Sharing.shareAsync(file.uri, {
          mimeType: 'text/csv',
          dialogTitle: 'Share Form Submissions',
          UTI: 'public.comma-separated-values-text',
        });
      } else {
        Alert.alert('Success', `CSV file saved to:\n${file.uri}`);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to export CSV file.');
      console.error('Export error:', error);
    } finally {
      setExporting(false);
    }
  };

  const handleExport = () => {
    if (Platform.OS === 'web') {
      handleExportWeb();
    } else {
      handleExportMobile();
    }
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.loadingText}>Loading submissions...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Export & Share Data</Text>
      </View>

      <ScrollView style={styles.scrollView}>
        <View style={styles.content}>
          <View style={styles.statsCard}>
            <Text style={styles.statsTitle}>📊 Export Statistics</Text>
            <View style={styles.statsRow}>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{submissions.length}</Text>
                <Text style={styles.statLabel}>Total Submissions</Text>
              </View>
            </View>
          </View>

          <View style={styles.infoCard}>
            <Text style={styles.infoTitle}>ℹ️ About Export</Text>
            <Text style={styles.infoText}>
              • Export all form submissions as a CSV file
            </Text>
            {Platform.OS === 'web' ? (
              <Text style={styles.infoText}>
                • CSV file will be downloaded to your browser's download folder
              </Text>
            ) : (
              <>
                <Text style={styles.infoText}>
                  • Save CSV file to your device
                </Text>
                <Text style={styles.infoText}>
                  • Share via WhatsApp, Email, or other apps
                </Text>
              </>
            )}
            <Text style={styles.infoText}>
              • CSV format is compatible with Excel and Google Sheets
            </Text>
          </View>

          <View style={styles.platformCard}>
            <Text style={styles.platformIcon}>
              {Platform.OS === 'web' ? '💻' : Platform.OS === 'ios' ? '📱' : '🤖'}
            </Text>
            <Text style={styles.platformText}>
              {Platform.OS === 'web' 
                ? 'Web Platform - Download CSV' 
                : Platform.OS === 'ios'
                ? 'iOS Platform - Save & Share CSV'
                : 'Android Platform - Save & Share CSV'}
            </Text>
          </View>

          <TouchableOpacity
            style={[
              styles.exportButton,
              (submissions.length === 0 || exporting) && styles.exportButtonDisabled
            ]}
            onPress={handleExport}
            disabled={submissions.length === 0 || exporting}
          >
            {exporting ? (
              <>
                <ActivityIndicator color="#fff" style={styles.buttonSpinner} />
                <Text style={styles.exportButtonText}>Exporting...</Text>
              </>
            ) : (
              <Text style={styles.exportButtonText}>
                {submissions.length > 0
                  ? Platform.OS === 'web'
                    ? `📥 Download CSV (${submissions.length} submission${submissions.length !== 1 ? 's' : ''})`
                    : `📤 Export & Share CSV (${submissions.length} submission${submissions.length !== 1 ? 's' : ''})`
                  : 'No Submissions to Export'}
              </Text>
            )}
          </TouchableOpacity>

          {Platform.OS !== 'web' && submissions.length > 0 && (
            <View style={styles.shareInfoCard}>
              <Text style={styles.shareInfoTitle}>📱 Share Options</Text>
              <Text style={styles.shareInfoText}>
                After exporting, you can share the CSV file via:
              </Text>
              <View style={styles.shareOptions}>
                <Text style={styles.shareOption}>• WhatsApp</Text>
                <Text style={styles.shareOption}>• Email</Text>
                <Text style={styles.shareOption}>• Drive</Text>
                <Text style={styles.shareOption}>• Messages</Text>
                <Text style={styles.shareOption}>• And more...</Text>
              </View>
            </View>
          )}
        </View>
      </ScrollView>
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
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#666',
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
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  statsCard: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 16,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#007AFF',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 14,
    color: '#666',
  },
  infoCard: {
    backgroundColor: '#E3F2FD',
    padding: 20,
    borderRadius: 12,
    marginBottom: 16,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1976D2',
    marginBottom: 12,
  },
  infoText: {
    fontSize: 14,
    color: '#1565C0',
    marginBottom: 6,
    lineHeight: 20,
  },
  platformCard: {
    backgroundColor: '#FFF3E0',
    padding: 20,
    borderRadius: 12,
    marginBottom: 24,
    alignItems: 'center',
  },
  platformIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  platformText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#E65100',
    textAlign: 'center',
  },
  exportButton: {
    backgroundColor: '#4CAF50',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 16,
  },
  exportButtonDisabled: {
    backgroundColor: '#ccc',
  },
  buttonSpinner: {
    marginRight: 8,
  },
  exportButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  shareInfoCard: {
    backgroundColor: '#F3E5F5',
    padding: 20,
    borderRadius: 12,
  },
  shareInfoTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6A1B9A',
    marginBottom: 8,
  },
  shareInfoText: {
    fontSize: 14,
    color: '#4A148C',
    marginBottom: 12,
  },
  shareOptions: {
    marginLeft: 8,
  },
  shareOption: {
    fontSize: 14,
    color: '#6A1B9A',
    marginBottom: 4,
  },
});
