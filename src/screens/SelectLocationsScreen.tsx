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
import {RootStackParamList, Location} from '../types';

type SelectLocationsScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'SelectLocations'
>;

interface Props {
  navigation: SelectLocationsScreenNavigationProp;
}

const SelectLocationsScreen: React.FC<Props> = ({navigation}) => {
  const [locationSearch, setLocationSearch] = useState('');
  const [selectedLocations, setSelectedLocations] = useState<Location[]>([]);
  const [searchResults, setSearchResults] = useState<Location[]>([]);

  // Mock location search
  const handleSearch = (text: string) => {
    setLocationSearch(text);
    if (text.length > 2) {
      // TODO: Implement real location search API
      const mockResults: Location[] = [
        {id: '1', name: 'New York, NY'},
        {id: '2', name: 'Los Angeles, CA'},
        {id: '3', name: 'San Francisco, CA'},
        {id: '4', name: 'Chicago, IL'},
        {id: '5', name: 'Austin, TX'},
      ].filter(loc => loc.name.toLowerCase().includes(text.toLowerCase()));
      setSearchResults(mockResults);
    } else {
      setSearchResults([]);
    }
  };

  const addLocation = (location: Location) => {
    if (selectedLocations.find(l => l.id === location.id)) {
      Alert.alert('Already Added', 'This location is already in your list');
      return;
    }
    setSelectedLocations([...selectedLocations, location]);
    setLocationSearch('');
    setSearchResults([]);
  };

  const removeLocation = (locationId: string) => {
    setSelectedLocations(selectedLocations.filter(l => l.id !== locationId));
  };

  const handleContinue = () => {
    if (selectedLocations.length === 0) {
      Alert.alert('Error', 'Please select at least one location');
      return;
    }
    // TODO: Save locations to backend
    console.log('Selected locations:', selectedLocations);
    navigation.navigate('Home');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Choose Locations</Text>
          <Text style={styles.subtitle}>
            Where should we search for events?
          </Text>
        </View>

        <View style={styles.searchSection}>
          <Text style={styles.label}>Search Locations</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter city, state, or region"
            value={locationSearch}
            onChangeText={handleSearch}
            autoCapitalize="words"
          />

          {searchResults.length > 0 && (
            <View style={styles.searchResults}>
              {searchResults.map(location => (
                <TouchableOpacity
                  key={location.id}
                  style={styles.searchResultItem}
                  onPress={() => addLocation(location)}>
                  <Text style={styles.searchResultText}>{location.name}</Text>
                  <Text style={styles.addIcon}>+</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        {selectedLocations.length > 0 && (
          <View style={styles.selectedSection}>
            <Text style={styles.selectedTitle}>
              Selected Locations ({selectedLocations.length})
            </Text>
            <FlatList
              data={selectedLocations}
              keyExtractor={item => item.id}
              renderItem={({item}) => (
                <View style={styles.locationItem}>
                  <Text style={styles.locationName}>{item.name}</Text>
                  <TouchableOpacity onPress={() => removeLocation(item.id)}>
                    <Text style={styles.removeButton}>Remove</Text>
                  </TouchableOpacity>
                </View>
              )}
            />
          </View>
        )}

        <View style={styles.footer}>
          <TouchableOpacity
            style={[
              styles.primaryButton,
              selectedLocations.length === 0 && styles.primaryButtonDisabled,
            ]}
            onPress={handleContinue}
            disabled={selectedLocations.length === 0}>
            <Text style={styles.primaryButtonText}>
              Start Discovering Events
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
  searchSection: {
    marginBottom: 24,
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
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  searchResults: {
    marginTop: 8,
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    maxHeight: 200,
  },
  searchResultItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  searchResultText: {
    fontSize: 16,
    color: '#1a1a1a',
  },
  addIcon: {
    fontSize: 24,
    color: '#007AFF',
    fontWeight: '600',
  },
  selectedSection: {
    flex: 1,
  },
  selectedTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 12,
  },
  locationItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
  },
  locationName: {
    fontSize: 16,
    color: '#1a1a1a',
    fontWeight: '500',
  },
  removeButton: {
    color: '#FF3B30',
    fontSize: 14,
    fontWeight: '600',
  },
  footer: {
    paddingVertical: 24,
  },
  primaryButton: {
    backgroundColor: '#007AFF',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  primaryButtonDisabled: {
    backgroundColor: '#B0D4FF',
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default SelectLocationsScreen;
