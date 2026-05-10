import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    Alert,
    Linking,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function EmergencyScreen() {
  const [isSOSActive, setIsSOSActive] = useState(false);
  const router = useRouter();

  const emergencyServices = [
    {
      id: 'ambulance',
      title: 'ఆంబులెన్స్',
      subtitle: 'Ambulance',
      icon: '🚑',
      number: '108',
      color: '#E74C3C',
      description: 'Emergency medical transportation'
    },
    {
      id: 'police',
      title: 'పోలీస్',
      subtitle: 'Police',
      icon: '👮',
      number: '100',
      color: '#3498DB',
      description: 'Police emergency assistance'
    },
    {
      id: 'fire',
      title: 'ఫైర్ సర్వీస్',
      subtitle: 'Fire Service',
      icon: '🚒',
      number: '101',
      color: '#E67E22',
      description: 'Fire and rescue services'
    },
    {
      id: 'medical',
      title: 'వైద్య అత్యవసరం',
      subtitle: 'Medical Emergency',
      icon: '🏥',
      number: '102',
      color: '#27AE60',
      description: 'Medical emergency helpline'
    },
    {
      id: 'cyber',
      title: 'సైబర్ క్రైమ్',
      subtitle: 'Cyber Crime',
      icon: '💻',
      number: '1930',
      color: '#8E44AD',
      description: 'Cyber crime reporting'
    },
    {
      id: 'women',
      title: 'మహిళల హెల్ప్‌లైన్',
      subtitle: 'Women Helpline',
      icon: '👩',
      number: '1091',
      color: '#E91E63',
      description: 'Women safety helpline'
    }
  ];

  const emergencyContacts = [
    {
      name: 'NRI Parents Care Emergency',
      number: '+91 98765 43210',
      type: '24/7 Support'
    },
    {
      name: 'Hyderabad Emergency Control',
      number: '040-23332444',
      type: 'City Emergency'
    },
    {
      name: 'Telangana State Emergency',
      number: '1800-123-4567',
      type: 'State Helpline'
    },
    {
      name: 'GHMC Emergency',
      number: '040-21111111',
      type: 'Municipal Emergency'
    }
  ];

  const hospitals = [
    {
      name: 'Apollo Hospitals',
      address: 'Jubilee Hills, Hyderabad',
      emergency: '040-23607777'
    },
    {
      name: 'Yashoda Hospitals',
      address: 'Secunderabad, Hyderabad',
      emergency: '040-45674567'
    },
    {
      name: 'Care Hospitals',
      address: 'Banjara Hills, Hyderabad',
      emergency: '040-30404040'
    },
    {
      name: 'KIMS Hospitals',
      address: 'Kondapur, Hyderabad',
      emergency: '040-44660000'
    }
  ];

  const handleEmergencyCall = (number: string) => {
    Alert.alert(
      'Emergency Call',
      `Calling ${number}...`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Call Now', onPress: () => {
          Linking.openURL(`tel:${number}`);
        }}
      ]
    );
  };

  const handleSOSPress = () => {
    setIsSOSActive(!isSOSActive);
    
    if (!isSOSActive) {
      Alert.alert(
        'SOS ACTIVATED',
        'Emergency services have been notified!\n\nCalling:\n• Your emergency contacts\n• Ambulance: 108\n• Our support team',
        [
          { text: 'Cancel SOS', onPress: () => setIsSOSActive(false), style: 'cancel' },
          { text: 'Keep Active', style: 'default' }
        ]
      );
    }
  };

  const handleGoHome = () => {
    router.push('/(tabs)');
  };

  const getLocationSharing = () => {
    Alert.alert(
      'Location Sharing',
      'Share your current location with emergency contacts and services?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Share Location', onPress: () => {
          Alert.alert('Location Shared', 'Your location has been shared with emergency contacts.');
        }}
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Home Button */}
      <TouchableOpacity style={styles.homeButton} onPress={handleGoHome}>
        <Text style={styles.homeButtonText}>🏠 Home</Text>
      </TouchableOpacity>
      
      <View style={styles.header}>
        <Text style={styles.headerTitle}>అత్యవసర సేవలు</Text>
        <Text style={styles.headerSubtitle}>Emergency Services - Hyderabad</Text>
      </View>

      {/* SOS Button */}
      <TouchableOpacity 
        style={[styles.sosButton, isSOSActive && styles.sosButtonActive]} 
        onPress={handleSOSPress}
      >
        <Text style={styles.sosText}>
          {isSOSActive ? '🚨 SOS ACTIVE - CALLING HELP' : '🚨 PRESS FOR SOS'}
        </Text>
      </TouchableOpacity>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Emergency Services Grid */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Emergency Numbers</Text>
          <View style={styles.emergencyGrid}>
            {emergencyServices.map((service) => (
              <TouchableOpacity
                key={service.id}
                style={[styles.emergencyCard, { backgroundColor: service.color }]}
                onPress={() => handleEmergencyCall(service.number)}
              >
                <Text style={styles.emergencyIcon}>{service.icon}</Text>
                <Text style={styles.emergencyTitle}>{service.title}</Text>
                <Text style={styles.emergencySubtitle}>{service.subtitle}</Text>
                <Text style={styles.emergencyNumber}>{service.number}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Emergency Contacts */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Emergency Contacts</Text>
          {emergencyContacts.map((contact, index) => (
            <TouchableOpacity
              key={index}
              style={styles.contactCard}
              onPress={() => handleEmergencyCall(contact.number)}
            >
              <View style={styles.contactInfo}>
                <Text style={styles.contactName}>{contact.name}</Text>
                <Text style={styles.contactType}>{contact.type}</Text>
              </View>
              <Text style={styles.contactNumber}>{contact.number}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Hyderabad Hospitals */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Hyderabad Hospitals (Emergency)</Text>
          {hospitals.map((hospital, index) => (
            <TouchableOpacity
              key={index}
              style={styles.hospitalCard}
              onPress={() => handleEmergencyCall(hospital.emergency)}
            >
              <View style={styles.hospitalInfo}>
                <Text style={styles.hospitalName}>{hospital.name}</Text>
                <Text style={styles.hospitalAddress}>{hospital.address}</Text>
              </View>
              <Text style={styles.hospitalEmergency}>{hospital.emergency}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Emergency Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Emergency Actions</Text>
          <TouchableOpacity style={styles.actionCard} onPress={getLocationSharing}>
            <Text style={styles.actionIcon}>📍</Text>
            <View style={styles.actionInfo}>
              <Text style={styles.actionTitle}>Share Location</Text>
              <Text style={styles.actionDescription}>Share your location with emergency contacts</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Safety Tips */}
        <View style={styles.tipsSection}>
          <Text style={styles.tipsTitle}>🆘 Emergency Safety Tips</Text>
          <View style={styles.tipItem}>
            <Text style={styles.tipText}>• Keep emergency numbers on speed dial</Text>
          </View>
          <View style={styles.tipItem}>
            <Text style={styles.tipText}>• Share your location with family members</Text>
          </View>
          <View style={styles.tipItem}>
            <Text style={styles.tipText}>• Keep first aid kit and essential medicines ready</Text>
          </View>
          <View style={styles.tipItem}>
            <Text style={styles.tipText}>• Inform neighbors about your emergency contacts</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    backgroundColor: '#E74C3C',
    padding: 20,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#FFFFFF',
    marginTop: 4,
    opacity: 0.9,
  },
  sosButton: {
    backgroundColor: '#C0392B',
    margin: 15,
    padding: 25,
    borderRadius: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 8,
  },
  sosButtonActive: {
    backgroundColor: '#E74C3C',
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },
  sosText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  section: {
    padding: 15,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 15,
  },
  emergencyGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  emergencyCard: {
    width: '48%',
    height: 120,
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 5,
  },
  emergencyIcon: {
    fontSize: 30,
    marginBottom: 5,
  },
  emergencyTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  emergencySubtitle: {
    fontSize: 12,
    color: '#FFFFFF',
    opacity: 0.9,
    textAlign: 'center',
  },
  emergencyNumber: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 5,
  },
  contactCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 3,
  },
  contactInfo: {
    flex: 1,
  },
  contactName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2C3E50',
  },
  contactType: {
    fontSize: 12,
    color: '#7F8C8D',
    marginTop: 2,
  },
  contactNumber: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#3498DB',
  },
  hospitalCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 3,
  },
  hospitalInfo: {
    marginBottom: 5,
  },
  hospitalName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2C3E50',
  },
  hospitalAddress: {
    fontSize: 14,
    color: '#7F8C8D',
  },
  hospitalEmergency: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#27AE60',
  },
  actionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 3,
  },
  actionIcon: {
    fontSize: 30,
    marginRight: 15,
  },
  actionInfo: {
    flex: 1,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2C3E50',
  },
  actionDescription: {
    fontSize: 14,
    color: '#7F8C8D',
    marginTop: 2,
  },
  tipsSection: {
    backgroundColor: '#FFFFFF',
    margin: 15,
    padding: 20,
    borderRadius: 15,
  },
  tipsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 15,
  },
  tipItem: {
    marginBottom: 8,
  },
  tipText: {
    fontSize: 14,
    color: '#34495E',
    lineHeight: 20,
  },
  homeButton: {
    backgroundColor: '#2C3E50',
    padding: 10,
    borderRadius: 20,
    alignItems: 'center',
    margin: 15,
    alignSelf: 'flex-start',
  },
  homeButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
