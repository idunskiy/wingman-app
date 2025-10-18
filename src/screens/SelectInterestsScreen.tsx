import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  SafeAreaView,
  ScrollView,
  Alert,
} from 'react-native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from '../types';

type SelectInterestsScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'SelectInterests'
>;

interface Props {
  navigation: SelectInterestsScreenNavigationProp;
}

const SelectInterestsScreen: React.FC<Props> = ({navigation}) => {
  const [interestsText, setInterestsText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  // Example suggested categories (in real app, these would come from AI)
  const [suggestedCategories, setSuggestedCategories] = useState<string[]>([]);

  const handleAnalyzeInterests = () => {
    if (interestsText.trim() === '') {
      Alert.alert('Error', 'Please describe your interests');
      return;
    }

    setIsProcessing(true);
    // TODO: Send to backend for AI processing
    // Simulating AI response
    setTimeout(() => {
      const mockCategories = [
        'Music Concerts',
        'Business Networking',
        'Travel & Adventure',
        'Food & Wine',
        'Art & Culture',
      ];
      setSuggestedCategories(mockCategories);
      setIsProcessing(false);
    }, 1500);
  };

  const handleContinue = () => {
    if (suggestedCategories.length === 0) {
      Alert.alert('Error', 'Please analyze your interests first');
      return;
    }
    // TODO: Save interests to backend
    console.log('Selected interests:', {interestsText, suggestedCategories});
    navigation.navigate('SelectLocations');
  };

  const removeCategory = (category: string) => {
    setSuggestedCategories(suggestedCategories.filter(c => c !== category));
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.title}>What Interests You?</Text>
            <Text style={styles.subtitle}>
              Describe the activities and events you'd like to discover
            </Text>
          </View>

          <View style={styles.form}>
            <Text style={styles.label}>Describe Your Interests</Text>
            <TextInput
              style={styles.textArea}
              placeholder="e.g., I love live music, especially jazz and indie rock. I enjoy networking events for entrepreneurs and startups. I'm also interested in wine tastings, art exhibitions, and weekend hiking trips..."
              value={interestsText}
              onChangeText={setInterestsText}
              multiline
              numberOfLines={8}
              textAlignVertical="top"
            />

            <TouchableOpacity
              style={[
                styles.analyzeButton,
                isProcessing && styles.analyzeButtonDisabled,
              ]}
              onPress={handleAnalyzeInterests}
              disabled={isProcessing}>
              <Text style={styles.analyzeButtonText}>
                {isProcessing ? 'Analyzing...' : 'Analyze My Interests'}
              </Text>
            </TouchableOpacity>

            {suggestedCategories.length > 0 && (
              <View style={styles.categoriesContainer}>
                <Text style={styles.categoriesTitle}>
                  Suggested Event Categories
                </Text>
                <Text style={styles.categoriesSubtitle}>
                  We'll find events matching these categories. Tap to remove.
                </Text>
                <View style={styles.categoriesGrid}>
                  {suggestedCategories.map((category, index) => (
                    <TouchableOpacity
                      key={index}
                      style={styles.categoryChip}
                      onPress={() => removeCategory(category)}>
                      <Text style={styles.categoryText}>{category}</Text>
                      <Text style={styles.categoryRemove}>×</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            )}
          </View>
        </View>
      </ScrollView>

      {suggestedCategories.length > 0 && (
        <View style={styles.footer}>
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={handleContinue}>
            <Text style={styles.primaryButtonText}>Continue</Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 100,
  },
  header: {
    marginBottom: 32,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
  },
  form: {
    flex: 1,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 8,
  },
  textArea: {
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    minHeight: 150,
  },
  analyzeButton: {
    backgroundColor: '#34C759',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  analyzeButtonDisabled: {
    backgroundColor: '#A8E3B5',
  },
  analyzeButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  categoriesContainer: {
    marginTop: 32,
  },
  categoriesTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  categoriesSubtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  categoryChip: {
    backgroundColor: '#007AFF',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  categoryText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
  },
  categoryRemove: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '600',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  primaryButton: {
    backgroundColor: '#007AFF',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default SelectInterestsScreen;
