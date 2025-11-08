import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StorageService } from '../services/storage';
import { FormTemplate, Question, Answer, FormSubmission } from '../types/form';
import sampleFormTemplate from '../sample-form.json';

export default function NewForm() {
  const router = useRouter();
  const [formTemplate, setFormTemplate] = useState<FormTemplate | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [currentAnswer, setCurrentAnswer] = useState<Answer | null>(null);
  const [additionalInputs, setAdditionalInputs] = useState<{ [key: string]: string }>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFormTemplate();
  }, []);

  const loadFormTemplate = async () => {
    try {
      // Load the constant sample-form.json
      const template = sampleFormTemplate as FormTemplate;
      
      // Save it to storage for reference
      await StorageService.saveFormTemplate(template);
      
      setFormTemplate(template);
      initializeCurrentAnswer(template.questions[0]);
    } catch (error) {
      console.error('Error loading form template:', error);
      Alert.alert('Error', 'Failed to load form template');
    } finally {
      setLoading(false);
    }
  };

  const initializeCurrentAnswer = (question: Question) => {
    setCurrentAnswer({
      questionNumber: question.questionNumber,
      selectedOptions: [],
      additionalInputs: {},
    });
    setAdditionalInputs({});
  };

  const handleOptionSelect = (optionText: string) => {
    if (!currentAnswer || !formTemplate) return;

    const question = formTemplate.questions[currentQuestionIndex];
    let newSelectedOptions: string[];

    if (question.questionType === 'yes/no' || question.questionType === 'mcq') {
      // Single selection
      newSelectedOptions = [optionText];
    } else {
      // Multi-select
      if (currentAnswer.selectedOptions.includes(optionText)) {
        newSelectedOptions = currentAnswer.selectedOptions.filter(opt => opt !== optionText);
      } else {
        newSelectedOptions = [...currentAnswer.selectedOptions, optionText];
      }
    }

    setCurrentAnswer({
      ...currentAnswer,
      selectedOptions: newSelectedOptions,
    });
  };

  const handleAdditionalInput = (optionText: string, value: string) => {
    setAdditionalInputs({
      ...additionalInputs,
      [optionText]: value,
    });
  };

  const handleNext = () => {
    if (!currentAnswer || !formTemplate) return;

    if (currentAnswer.selectedOptions.length === 0) {
      Alert.alert('Required', 'Please select at least one option');
      return;
    }

    const finalAnswer: Answer = {
      ...currentAnswer,
      additionalInputs: Object.keys(additionalInputs).length > 0 ? additionalInputs : undefined,
    };

    const newAnswers = [...answers, finalAnswer];
    setAnswers(newAnswers);

    if (currentQuestionIndex < formTemplate.questions.length - 1) {
      const nextIndex = currentQuestionIndex + 1;
      setCurrentQuestionIndex(nextIndex);
      initializeCurrentAnswer(formTemplate.questions[nextIndex]);
    } else {
      // Save submission
      saveSubmission(newAnswers);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      const prevIndex = currentQuestionIndex - 1;
      setCurrentQuestionIndex(prevIndex);
      
      // Load previous answer
      const prevAnswer = answers[prevIndex];
      setCurrentAnswer(prevAnswer);
      setAdditionalInputs(prevAnswer.additionalInputs || {});
      
      // Remove last answer from the list
      setAnswers(answers.slice(0, -1));
    }
  };

  const saveSubmission = async (finalAnswers: Answer[]) => {
    try {
      const submission: FormSubmission = {
        id: Date.now().toString(),
        submittedAt: new Date().toISOString(),
        answers: finalAnswers,
        synced: false,
      };

      await StorageService.saveSubmission(submission);
      
      // Show success message and redirect to home
      Alert.alert('Success', 'Form submitted successfully!');
      
      // Redirect to home screen immediately after saving
      router.push('/');
    } catch (error) {
      Alert.alert('Error', 'Failed to save form submission');
      console.error('Error saving submission:', error);
    }
  };

  if (loading || !formTemplate) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.loadingText}>Loading form...</Text>
      </View>
    );
  }

  const currentQuestion = formTemplate.questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / formTemplate.questions.length) * 100;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.content}>
          <Text style={styles.formTitle}>{formTemplate.title}</Text>
          
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${progress}%` }]} />
          </View>
          <Text style={styles.progressText}>
            Question {currentQuestionIndex + 1} of {formTemplate.questions.length}
          </Text>

          <View style={styles.questionCard}>
            <Text style={styles.questionNumber}>Q{currentQuestion.questionNumber}</Text>
            <Text style={styles.questionText}>{currentQuestion.questionText}</Text>
            <Text style={styles.questionType}>
              Type: {currentQuestion.questionType.toUpperCase()}
            </Text>

            <View style={styles.optionsContainer}>
              {currentQuestion.options.map((option, index) => {
                const isSelected = currentAnswer?.selectedOptions.includes(option.text);
                
                return (
                  <View key={index}>
                    <TouchableOpacity
                      style={[
                        styles.optionButton,
                        isSelected && styles.optionButtonSelected,
                      ]}
                      onPress={() => handleOptionSelect(option.text)}
                    >
                      <Text
                        style={[
                          styles.optionText,
                          isSelected && styles.optionTextSelected,
                        ]}
                      >
                        {option.text}
                      </Text>
                    </TouchableOpacity>

                    {option.requiresInput && isSelected && (
                      <TextInput
                        style={styles.additionalInput}
                        placeholder={option.inputPlaceholder || 'Enter additional information...'}
                        value={additionalInputs[option.text] || ''}
                        onChangeText={(text) => handleAdditionalInput(option.text, text)}
                        multiline
                      />
                    )}
                  </View>
                );
              })}
            </View>
          </View>

          <View style={styles.navigationButtons}>
            {currentQuestionIndex > 0 && (
              <TouchableOpacity style={styles.navButton} onPress={handlePrevious}>
                <Text style={styles.navButtonText}>← Previous</Text>
              </TouchableOpacity>
            )}
            <TouchableOpacity
              style={[styles.navButton, styles.nextButton]}
              onPress={handleNext}
            >
              <Text style={[styles.navButtonText, styles.nextButtonText]}>
                {currentQuestionIndex < formTemplate.questions.length - 1 ? 'Next →' : 'Submit'}
              </Text>
            </TouchableOpacity>
          </View>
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
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
    textAlign: 'center',
  },
  description: {
    fontSize: 16,
    color: '#666',
    marginBottom: 30,
    textAlign: 'center',
    lineHeight: 24,
  },
  primaryButton: {
    backgroundColor: '#007AFF',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  secondaryButton: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
  },
  secondaryButtonText: {
    color: '#333',
    fontSize: 18,
    fontWeight: '600',
  },
  formTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
    textAlign: 'center',
  },
  progressBar: {
    height: 8,
    backgroundColor: '#e0e0e0',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#007AFF',
  },
  progressText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 20,
    textAlign: 'center',
  },
  questionCard: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  questionNumber: {
    fontSize: 14,
    fontWeight: '600',
    color: '#007AFF',
    marginBottom: 8,
  },
  questionText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
    lineHeight: 28,
  },
  questionType: {
    fontSize: 12,
    color: '#999',
    marginBottom: 20,
  },
  optionsContainer: {
    gap: 12,
  },
  optionButton: {
    backgroundColor: '#f8f8f8',
    padding: 16,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#e0e0e0',
  },
  optionButtonSelected: {
    backgroundColor: '#E3F2FD',
    borderColor: '#007AFF',
  },
  optionText: {
    fontSize: 16,
    color: '#333',
  },
  optionTextSelected: {
    color: '#007AFF',
    fontWeight: '600',
  },
  additionalInput: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    marginTop: 8,
    fontSize: 16,
    minHeight: 80,
    textAlignVertical: 'top',
  },
  navigationButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  navButton: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
  },
  nextButton: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  navButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  nextButtonText: {
    color: '#fff',
  },
});
