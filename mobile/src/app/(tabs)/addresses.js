
import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  Pressable,
  Alert,
} from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import * as Location from 'expo-location';

const initialRegion = {
  latitude: 27.7172,
  longitude: 85.3240,
  latitudeDelta: 0.025,
  longitudeDelta: 0.025,
};

export default function AddressesScreen() {
  const [region, setRegion] = useState(initialRegion);
  const [marker, setMarker] = useState({
    latitude: initialRegion.latitude,
    longitude: initialRegion.longitude,
  });

  const [addresses, setAddresses] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [type, setType] = useState('Home');
  const [house, setHouse] = useState('');
  const [street, setStreet] = useState('');
  const [area, setArea] = useState('');
  const [city, setCity] = useState('Kathmandu');

  const updateLocation = async (coordinate) => {
  // Update the marker immediately
  setMarker(coordinate);

  try {
    // Convert map coordinates into a readable address
    const results = await Location.reverseGeocodeAsync({
      latitude: coordinate.latitude,
      longitude: coordinate.longitude,
    });

    if (results.length > 0) {
      const address = results[0];

      // Automatically fill the address fields
      setStreet(address.street || address.name || '');

      setArea(
        address.district ||
        address.subregion ||
        address.city ||
        ''
      );

      setCity(
        address.city ||
        address.subregion ||
        address.region ||
        'Kathmandu'
      );
    }
  } catch (error) {
    console.log('Address lookup failed:', error);
  }
};

  const getCurrentLocation = async () => {
    try {
      const permission = await Location.requestForegroundPermissionsAsync();

      if (!permission.granted) {
        Alert.alert(
          'Location permission required',
          'Please allow location access to use your current location.'
        );
        return;
      }

      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      const coordinate = {
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      };

      updateLocation(coordinate);
    } catch {
      Alert.alert('Location unavailable', 'Could not retrieve your location.');
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setType('Home');
    setHouse('');
    setStreet('');
    setArea('');
    setCity('Kathmandu');
  };

  const saveAddress = () => {
    if (!house.trim() || !street.trim() || !area.trim() || !city.trim()) {
      Alert.alert('Missing details', 'Please complete all address fields.');
      return;
    }

    const address = {
      id: editingId || String(Date.now()),
      type,
      house: house.trim(),
      street: street.trim(),
      area: area.trim(),
      city: city.trim(),
      latitude: marker.latitude,
      longitude: marker.longitude,
      isDefault: editingId
        ? addresses.find((item) => item.id === editingId)?.isDefault || false
        : addresses.length === 0,
    };

    if (editingId) {
      setAddresses((previous) =>
        previous.map((item) => item.id === editingId ? address : item)
      );
    } else {
      setAddresses((previous) => [...previous, address]);
    }

    resetForm();
    Alert.alert('Success', 'Your address has been saved.');
  };

  const editAddress = (address) => {
    setEditingId(address.id);
    setType(address.type);
    setHouse(address.house);
    setStreet(address.street);
    setArea(address.area);
    setCity(address.city);

    updateLocation({
      latitude: address.latitude,
      longitude: address.longitude,
    });
  };

  const deleteAddress = (id) => {
    Alert.alert('Delete Address', 'Are you sure you want to delete this address?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          setAddresses((previous) => {
            const remaining = previous.filter((item) => item.id !== id);

            if (remaining.length > 0 && !remaining.some((item) => item.isDefault)) {
              remaining[0] = { ...remaining[0], isDefault: true };
            }

            return remaining;
          });

          if (editingId === id) resetForm();
        },
      },
    ]);
  };

  const makeDefault = (id) => {
    setAddresses((previous) =>
      previous.map((item) => ({
        ...item,
        isDefault: item.id === id,
      }))
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>My Addresses</Text>
          <Text style={styles.subtitle}>
            Choose where your groceries should be delivered.
          </Text>
        </View>

        {/* Map */}
        <View style={styles.mapCard}>
          <View style={styles.mapHeading}>
            <Text style={styles.sectionTitle}>Choose your location</Text>
            <Text style={styles.mapHint}>Move the pin or tap the map</Text>
          </View>
        
        <MapView
            style={styles.map}
            initialRegion={initialRegion}
            onPress={(event) => updateLocation(event.nativeEvent.coordinate)}
            onRegionChangeComplete={(newRegion) => {
            setRegion(newRegion);
             }}
        >
            <Marker
              coordinate={marker}
              draggable
              onDragEnd={(event) =>
                updateLocation(event.nativeEvent.coordinate)
              }
              title="Delivery Location"
              description="Your selected location"
            />
          </MapView>

          <Pressable
            style={styles.locationButton}
            onPress={getCurrentLocation}
          >
            <Text style={styles.locationButtonText}>
              📍 Use My Current Location
            </Text>
          </Pressable>

          <Text style={styles.coordinates}>
            {marker.latitude.toFixed(5)}, {marker.longitude.toFixed(5)}
          </Text>
        </View>

        {/* Address Form */}
        <View style={styles.formCard}>
          <Text style={styles.sectionTitle}>
            {editingId ? 'Edit Address' : 'Address Details'}
          </Text>

          <Text style={styles.label}>Address Type</Text>

          <View style={styles.typeRow}>
            {['Home', 'Work', 'Other'].map((item) => (
              <Pressable
                key={item}
                style={[
                  styles.typeButton,
                  type === item && styles.typeButtonActive,
                ]}
                onPress={() => setType(item)}
              >
                <Text
                  style={[
                    styles.typeText,
                    type === item && styles.typeTextActive,
                  ]}
                >
                  {item === 'Home' ? '🏠' : item === 'Work' ? '🏢' : '📍'} {item}
                </Text>
              </Pressable>
            ))}
          </View>

          <Text style={styles.label}>House / Building Number</Text>
          <TextInput
            style={styles.input}
            value={house}
            onChangeText={setHouse}
            placeholder="e.g. House 12"
          />

          <Text style={styles.label}>Street Name</Text>
          <TextInput
            style={styles.input}
            value={street}
            onChangeText={setStreet}
            placeholder="Enter street name"
          />

          <Text style={styles.label}>Area / Neighborhood</Text>
          <TextInput
            style={styles.input}
            value={area}
            onChangeText={setArea}
            placeholder="e.g. New Baneshwor"
          />

          <Text style={styles.label}>City</Text>
          <TextInput
            style={styles.input}
            value={city}
            onChangeText={setCity}
            placeholder="Enter city"
          />

          <Pressable style={styles.saveButton} onPress={saveAddress}>
            <Text style={styles.saveButtonText}>
              {editingId ? 'Update Address' : '+ Save Address'}
            </Text>
          </Pressable>

          {editingId && (
            <Pressable style={styles.cancelButton} onPress={resetForm}>
              <Text style={styles.cancelText}>Cancel Editing</Text>
            </Pressable>
          )}
        </View>

        {/* Saved Addresses */}
        <View style={styles.savedSection}>
          <Text style={styles.sectionTitle}>Saved Addresses</Text>

          {addresses.length === 0 ? (
            <View style={styles.emptyCard}>
              <Text style={styles.emptyIcon}>📍</Text>
              <Text style={styles.emptyTitle}>No saved addresses yet</Text>
              <Text style={styles.emptySubtitle}>
                Add your first delivery address above.
              </Text>
            </View>
          ) : (
            addresses.map((item) => (
              <View key={item.id} style={styles.addressCard}>
                <View style={styles.addressTop}>
                  <View style={styles.addressIcon}>
                    <Text style={styles.addressEmoji}>
                      {item.type === 'Home' ? '🏠' : item.type === 'Work' ? '🏢' : '📍'}
                    </Text>
                  </View>

                  <View style={styles.addressInfo}>
                    <Text style={styles.addressType}>{item.type}</Text>
                    <Text style={styles.addressDetails}>
                      {item.house}, {item.street}, {item.area}, {item.city}
                    </Text>
                  </View>

                  {item.isDefault && (
                    <View style={styles.defaultBadge}>
                      <Text style={styles.defaultText}>DEFAULT</Text>
                    </View>
                  )}
                </View>

                <View style={styles.actionRow}>
                  {!item.isDefault && (
                    <Pressable onPress={() => makeDefault(item.id)}>
                      <Text style={styles.actionText}>Set Default</Text>
                    </Pressable>
                  )}

                  <Pressable onPress={() => editAddress(item)}>
                    <Text style={styles.actionText}>Edit</Text>
                  </Pressable>

                  <Pressable onPress={() => deleteAddress(item.id)}>
                    <Text style={styles.deleteText}>Delete</Text>
                  </Pressable>
                </View>
              </View>
            ))
          )}
        </View>

        <View style={{ height: 30 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0FDF4',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 18,
  },
  title: {
    fontSize: 27,
    fontWeight: '800',
    color: '#14532D',
  },
  subtitle: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 6,
  },
  mapCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    padding: 12,
    borderRadius: 20,
    elevation: 3,
  },
  mapHeading: {
    padding: 5,
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#14532D',
  },
  mapHint: {
    fontSize: 11,
    color: '#94A3B8',
    marginTop: 4,
  },
  map: {
    width: '100%',
    height: 250,
    borderRadius: 14,
  },
  locationButton: {
    backgroundColor: '#DCFCE7',
    padding: 13,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 12,
  },
  locationButtonText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#15803D',
  },
  coordinates: {
    fontSize: 10,
    color: '#94A3B8',
    textAlign: 'center',
    marginTop: 9,
  },
  formCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginTop: 18,
    padding: 18,
    borderRadius: 20,
    elevation: 2,
  },
  label: {
    fontSize: 12,
    fontWeight: '700',
    color: '#334155',
    marginTop: 16,
    marginBottom: 8,
  },
  typeRow: {
    flexDirection: 'row',
    gap: 8,
  },
  typeButton: {
    flex: 1,
    paddingVertical: 11,
    borderRadius: 12,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
  },
  typeButtonActive: {
    backgroundColor: '#DCFCE7',
    borderWidth: 1,
    borderColor: '#22C55E',
  },
  typeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#64748B',
  },
  typeTextActive: {
    color: '#15803D',
  },
  input: {
    height: 48,
    backgroundColor: '#F8FAFC',
    borderRadius: 11,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingHorizontal: 13,
    fontSize: 13,
    color: '#1E293B',
  },
  saveButton: {
    backgroundColor: '#16A34A',
    height: 52,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 24,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },
  cancelButton: {
    alignItems: 'center',
    padding: 13,
  },
  cancelText: {
    color: '#64748B',
    fontWeight: '700',
  },
  savedSection: {
    marginHorizontal: 16,
    marginTop: 24,
  },
  emptyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 25,
    alignItems: 'center',
    marginTop: 12,
  },
  emptyIcon: {
    fontSize: 34,
  },
  emptyTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#334155',
    marginTop: 10,
  },
  emptySubtitle: {
    fontSize: 11,
    color: '#94A3B8',
    marginTop: 5,
  },
  addressCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 17,
    padding: 15,
    marginTop: 12,
    elevation: 2,
  },
  addressTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  addressIcon: {
    width: 43,
    height: 43,
    borderRadius: 13,
    backgroundColor: '#DCFCE7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addressEmoji: {
    fontSize: 20,
  },
  addressInfo: {
    flex: 1,
    marginLeft: 11,
  },
  addressType: {
    fontSize: 14,
    fontWeight: '800',
    color: '#1E293B',
  },
  addressDetails: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 4,
    lineHeight: 16,
  },
  defaultBadge: {
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 7,
  },
  defaultText: {
    fontSize: 8,
    fontWeight: '800',
    color: '#15803D',
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 20,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    marginTop: 14,
    paddingTop: 12,
  },
  actionText: {
    color: '#15803D',
    fontSize: 12,
    fontWeight: '700',
  },
  deleteText: {
    color: '#DC2626',
    fontSize: 12,
    fontWeight: '700',
  },
});
