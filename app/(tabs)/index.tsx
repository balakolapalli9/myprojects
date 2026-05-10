import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    Alert,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const router = useRouter();

  const services = [
    {
      id: 'healthcare',
      title: 'వైద్య సేవలు',
      subtitle: 'Healthcare',
      icon: '🏥',
      color: '#4A90E2',
      services: ['Doctor Appointments', 'Medicine Delivery', 'Emergency Care', 'Health Checkups']
    },
    {
      id: 'legal',
      title: 'చట్టపరమైన సేవలు',
      subtitle: 'Legal Services',
      icon: '⚖️',
      color: '#4A90E2',
      services: ['Property Papers', 'Will Creation', 'Power of Attorney', 'Legal Consultation']
    },
    {
      id: 'financial',
      title: 'ఆర్థిక సేవలు',
      subtitle: 'Financial Services',
      icon: '💰',
      color: '#4A90E2',
      services: ['Bill Payments', 'Banking Help', 'Tax Filing', 'Investment Management']
    },
    {
      id: 'daily',
      title: 'రోజువారీ సేవలు',
      subtitle: 'Daily Services',
      icon: '🏠',
      color: '#FF6B35',
      services: ['Grocery Shopping', 'Home Maintenance', 'Cooking Help', 'Transportation']
    },
    {
      id: 'emergency',
      title: 'అత్యవసర సేవలు',
      subtitle: 'Emergency',
      icon: '🚨',
      color: '#E74C3C',
      services: ['SOS Button', 'Ambulance', 'Police', 'Fire Service']
    },
    {
      id: 'technology',
      title: 'సాంకేతిక సహాయం',
      subtitle: 'Tech Support',
      icon: '📱',
      color: '#718096',
      services: ['Phone Help', 'Video Calls', 'App Setup', 'Security']
    }
  ];

  const handleServicePress = (serviceId: string) => {
    // Navigate to specific service screens
    switch(serviceId) {
      case 'healthcare':
        router.push('/(tabs)/healthcare');
        break;
      case 'legal':
        router.push('/(tabs)/legal');
        break;
      case 'financial':
        router.push('/(tabs)/financial');
        break;
      case 'daily':
        Alert.alert(
          'Daily Services',
          'Opening daily services booking...',
          [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Book Service', onPress: () => handleDailyServiceBooking() }
          ]
        );
        break;
      case 'emergency':
        router.push('/(tabs)/emergency');
        break;
      case 'technology':
        Alert.alert(
          'Tech Support',
          'Opening technology support...',
          [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Get Help', onPress: () => handleTechSupport() }
          ]
        );
        break;
      default:
        Alert.alert('Service', `${serviceId} service selected`);
    }
  };

  const handleDailyServiceBooking = () => {
    Alert.alert(
      'Daily Services',
      'Select a service:',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Grocery Shopping', onPress: () => bookDailyService('grocery') },
        { text: 'Home Maintenance', onPress: () => bookDailyService('maintenance') },
        { text: 'Cooking Help', onPress: () => bookDailyService('cooking') },
        { text: 'Transportation', onPress: () => bookDailyService('transport') }
      ]
    );
  };

  const handleTechSupport = () => {
    Alert.alert(
      'Technology Support',
      'How can we help you today?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Phone Help', onPress: () => bookTechService('phone') },
        { text: 'Video Call Setup', onPress: () => bookTechService('video') },
        { text: 'App Help', onPress: () => bookTechService('app') },
        { text: 'Security Help', onPress: () => bookTechService('security') }
      ]
    );
  };

  const bookDailyService = (serviceType: string) => {
    Alert.alert(
      'Service Booking',
      `Your ${serviceType} service request has been received. Our team will contact you within 2 hours.\n\nEstimated time: 2-4 hours\nCost: ₹200-500`,
      [
        { text: 'OK', onPress: () => {
          Alert.alert('Confirmed', 'Service request confirmed! You will receive a call shortly.');
        }}
      ]
    );
  };

  const bookTechService = (serviceType: string) => {
    Alert.alert(
      'Tech Support Booking',
      `Your ${serviceType} support request has been registered. Our tech expert will call you within 1 hour.\n\nCost: ₹100-300`,
      [
        { text: 'OK', onPress: () => {
          Alert.alert('Support Scheduled', 'Tech support confirmed! You will receive assistance shortly.');
        }}
      ]
    );
  };

  const handleEmergencyPress = () => {
    Alert.alert(
      'EMERGENCY SOS',
      'Calling Emergency Services...\nAmbulance: 108\nPolice: 100',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Call Now', onPress: () => console.log('Emergency call initiated') }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#4A90E2" />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>CareBridge</Text>
          <Text style={styles.headerSubtitle}>Hyderabad - హైదరాబాద్</Text>
        </View>
        <TouchableOpacity style={styles.languageSelector}>
          <Text style={styles.languageText}>🇮🇳</Text>
        </TouchableOpacity>
      </View>

      {/* Emergency SOS Button */}
      <TouchableOpacity 
        style={styles.emergencyButton} 
        onPress={handleEmergencyPress}
      >
        <Text style={styles.emergencyText}>🚨 SOS EMERGENCY</Text>
      </TouchableOpacity>

      {/* Services Grid */}
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.servicesGrid}>
          {services.map((service) => (
            <TouchableOpacity
              key={service.id}
              style={[styles.serviceCard, { backgroundColor: service.color }]}
              onPress={() => handleServicePress(service.id)}
            >
              <View style={styles.serviceIcon}>
                <Text style={styles.iconText}>{service.icon}</Text>
              </View>
              <Text style={styles.serviceTitle}>{service.title}</Text>
              <Text style={styles.serviceSubtitle}>{service.subtitle}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionButtons}>
            <TouchableOpacity style={styles.actionButton}>
              <Text style={styles.actionIcon}>📞</Text>
              <Text style={styles.actionText}>Call Support</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <Text style={styles.actionIcon}>💬</Text>
              <Text style={styles.actionText}>Video Call</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <Text style={styles.actionIcon}>📅</Text>
              <Text style={styles.actionText}>Schedule</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Contact Info */}
        <View style={styles.contactSection}>
          <Text style={styles.sectionTitle}>24/7 Hyderabad Support</Text>
          <Text style={styles.contactText}>📞 1800-123-4567</Text>
          <Text style={styles.contactText}>📱 +91 98765 43210</Text>
          <Text style={styles.contactText}>📍 Serving: Hyderabad, Secunderabad, Cyberabad</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    backgroundColor: '#4A90E2',
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerContent: {
    flex: 1,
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
  languageSelector: {
    backgroundColor: '#4A90E2',
    padding: 8,
    borderRadius: 20,
  },
  languageText: {
    fontSize: 18,
  },
  emergencyButton: {
    backgroundColor: '#DC2626',
    margin: 16,
    padding: 24,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
  },
  emergencyText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  servicesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  serviceCard: {
    width: '48%',
    height: 150,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F8F9FA',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  serviceIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#4A90E2',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  iconText: {
    fontSize: 24,
  },
  serviceTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1F2937',
    textAlign: 'center',
  },
  serviceSubtitle: {
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
    marginTop: 4,
  },
  quickActions: {
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 16,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionButton: {
    flex: 1,
    backgroundColor: '#F8F9FA',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginHorizontal: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2.22,
    elevation: 3,
  },
  actionIcon: {
    fontSize: 24,
    marginBottom: 4,
  },
  actionText: {
    fontSize: 12,
    color: '#1F2937',
    textAlign: 'center',
  },
  contactSection: {
    backgroundColor: '#F8F9FA',
    margin: 16,
    padding: 24,
    borderRadius: 12,
    alignItems: 'center',
  },
  contactText: {
    fontSize: 16,
    color: '#1F2937',
    marginVertical: 4,
  },
});
