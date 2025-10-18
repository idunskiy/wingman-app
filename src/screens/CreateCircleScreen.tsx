import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  SafeAreaView,
  FlatList,
  Alert,
} from 'react-native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from '../types';

type CreateCircleScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'CreateCircle'
>;

interface Props {
  navigation: CreateCircleScreenNavigationProp;
}

const CreateCircleScreen: React.FC<Props> = ({navigation}) => {
  const [circleName, setCircleName] = useState('');
  const [memberEmail, setMemberEmail] = useState('');
  const [members, setMembers] = useState<string[]>([]);

  const addMember = () => {
    if (memberEmail.trim() === '') {
      Alert.alert('Error', 'Please enter an email address');
      return;
    }
    if (members.includes(memberEmail)) {
      Alert.alert('Error', 'This member is already added');
      return;
    }
    setMembers([...members, memberEmail]);
    setMemberEmail('');
  };

  const removeMember = (email: string) => {
    setMembers(members.filter(m => m !== email));
  };

  const handleContinue = () => {
    if (circleName.trim() === '') {
      Alert.alert('Error', 'Please enter a circle name');
      return;
    }
    // TODO: Save circle to backend
    console.log('Creating circle:', {circleName, members});
    navigation.navigate('SelectInterests');
  };

  const handleSkip = () => {
    // Allow users to skip adding members initially
    if (circleName.trim() === '') {
      Alert.alert('Error', 'Please enter a circle name');
      return;
    }
    navigation.navigate('SelectInterests');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Create Your Circle</Text>
          <Text style={styles.subtitle}>
            Add friends and loved ones to share events with
          </Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.label}>Circle Name</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g., Family, Best Friends, Work Buddies"
            value={circleName}
            onChangeText={setCircleName}
            autoCapitalize="words"
          />

          <Text style={styles.label}>Add Members</Text>
          <View style={styles.addMemberContainer}>
            <TextInput
              style={[styles.input, styles.memberInput]}
              placeholder="Enter email address"
              value={memberEmail}
              onChangeText={setMemberEmail}
              autoCapitalize="none"
              keyboardType="email-address"
            />
            <TouchableOpacity style={styles.addButton} onPress={addMember}>
              <Text style={styles.addButtonText}>Add</Text>
            </TouchableOpacity>
          </View>

          {members.length > 0 && (
            <View style={styles.membersContainer}>
              <Text style={styles.membersTitle}>
                Members ({members.length})
              </Text>
              <FlatList
                data={members}
                keyExtractor={(item, index) => index.toString()}
                renderItem={({item}) => (
                  <View style={styles.memberItem}>
                    <Text style={styles.memberEmail}>{item}</Text>
                    <TouchableOpacity onPress={() => removeMember(item)}>
                      <Text style={styles.removeButton}>Remove</Text>
                    </TouchableOpacity>
                  </View>
                )}
              />
            </View>
          )}
        </View>

        <View style={styles.footer}>
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={handleContinue}>
            <Text style={styles.primaryButtonText}>Continue</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
            <Text style={styles.skipButtonText}>
              Skip for now (add members later)
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 24,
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
  input: {
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  addMemberContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  memberInput: {
    flex: 1,
    marginBottom: 0,
  },
  addButton: {
    backgroundColor: '#007AFF',
    borderRadius: 12,
    padding: 16,
    paddingHorizontal: 24,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  membersContainer: {
    marginTop: 24,
    flex: 1,
  },
  membersTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 12,
  },
  memberItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
  },
  memberEmail: {
    fontSize: 16,
    color: '#1a1a1a',
  },
  removeButton: {
    color: '#FF3B30',
    fontSize: 14,
    fontWeight: '600',
  },
  footer: {
    paddingBottom: 24,
  },
  primaryButton: {
    backgroundColor: '#007AFF',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginBottom: 12,
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  skipButton: {
    alignItems: 'center',
    padding: 12,
  },
  skipButtonText: {
    color: '#007AFF',
    fontSize: 14,
  },
});

export default CreateCircleScreen;
