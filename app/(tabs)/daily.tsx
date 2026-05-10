import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    Alert,
    Linking,
    Modal,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function DailyServicesScreen() {
  const [selectedService, setSelectedService] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [address, setAddress] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [description, setDescription] = useState('');
  const router = useRouter();

  const dailyServices = [
    {
      id: 'grocery',
      title: 'కిరాణా సరుక్కులు',
      subtitle: 'Grocery Shopping',
      icon: '🛒',
      description: 'Fresh groceries and essentials delivered to your doorstep',
      providers: ['BigBasket', 'Amazon Fresh', 'Local Kirana Stores', 'Hyderabad Supermarkets'],
      estimatedTime: '1-2 hours',
      cost: '₹50-200'
    },
    {
      id: 'maintenance',
      title: 'హోమ్ మెయింటెనెన్స్',
      subtitle: 'Home Maintenance',
      icon: '🔧',
      description: 'Plumbing, electrical, carpentry and other home repairs',
      providers: ['Urban Company', 'Local Technicians', 'Handyman Services', 'Hyderabad Repairs'],
      estimatedTime: '2-4 hours',
      cost: '₹300-1000'
    },
    {
      id: 'cooking',
      title: 'వంట సహాయం',
      subtitle: 'Cooking Help',
      icon: '👩‍🍳',
      description: 'Home cooking, meal preparation and kitchen assistance',
      providers: ['Home Chefs', 'Cooking Services', 'Meal Plans', 'Hyderabad Caterers'],
      estimatedTime: '1-3 hours',
      cost: '₹200-800'
    },
    {
      id: 'transport',
      title: 'రవాణి సేవలు',
      subtitle: 'Transportation',
      icon: '🚗',
      description: 'Driver services, airport transfers and local transportation',
      providers: ['Ola', 'Uber', 'Local Drivers', 'Hyderabad Cabs'],
      estimatedTime: '30 mins - 1 hour',
      cost: '₹100-500'
    },
    {
      id: 'cleaning',
      title: 'శుభ్రత్వ సేవలు',
      subtitle: 'Cleaning Services',
      icon: '🧹',
      description: 'Home cleaning, deep cleaning and maintenance',
      providers: ['Urban Company', 'Local Cleaners', 'Professional Services', 'Hyderabad Cleaners'],
      estimatedTime: '2-4 hours',
      cost: '₹500-1500'
    },
    {
      id: 'companionship',
      title: 'స్నేహితుల సంగం',
      subtitle: 'Companionship',
      icon: '👥',
      description: 'Conversation partners, walking companions and social activities',
      providers: ['Companion Services', 'Social Clubs', 'Volunteer Groups', 'Hyderabad Community'],
      estimatedTime: 'Flexible',
      cost: '₹100-300/hour'
    }
  ];

  const handleServicePress = (service: any) => {
    setSelectedService(service.title);
    setShowModal(true);
  };

  const handleBookService = () => {
    if (!address.trim() || !phoneNumber.trim()) {
      Alert.alert('Missing Information', 'Please provide your address and phone number.');
      return;
    }

    Alert.alert(
      'Service Booking Confirmed',
      `Your ${selectedService} service has been booked!\n\n📍 Address: ${address}\n📞 Phone: ${phoneNumber}\n\nOur team will contact you within 30 minutes.\n\nEstimated cost: ₹200-800`,
      [
        { text: 'OK', onPress: () => {
          setShowModal(false);
          setAddress('');
          setPhoneNumber('');
          setDescription('');
          Alert.alert('Success', 'Service request confirmed! You will receive a call shortly.');
        }}
      ]
    );
  };

  const handleGoHome = () => {
    router.push('/(tabs)');
  };

  const handleCallProvider = (phoneNumber: string) => {
    Alert.alert(
      'Call Provider',
      `Call ${phoneNumber}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Call Now', onPress: () => {
          Linking.openURL(`tel:${phoneNumber}`);
        }}
      ]
    );
  };

  const handleEmergencyDaily = () => {
    Alert.alert(
      'Daily Service Emergency',
      'For urgent daily service needs:\n\n📞 24/7 Support: +91 98765 43210\n🚨 Emergency: 108',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Call Support', onPress: () => {
          Linking.openURL('tel:+919876543210');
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
        <Text style={styles.headerTitle}>రోజువారీ సేవలు</Text>
        <Text style={styles.headerSubtitle}>Daily Services - Hyderabad</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.servicesContainer}>
          {dailyServices.map((service) => (
            <TouchableOpacity
              key={service.id}
              style={styles.serviceCard}
              onPress={() => handleServicePress(service)}
            >
              <View style={styles.serviceHeader}>
                <Text style={styles.serviceIcon}>{service.icon}</Text>
                <View style={styles.serviceInfo}>
                  <Text style={styles.serviceTitle}>{service.title}</Text>
                  <Text style={styles.serviceSubtitle}>{service.subtitle}</Text>
                </View>
              </View>
              <Text style={styles.serviceDescription}>{service.description}</Text>
              <View style={styles.serviceDetails}>
                <View style={styles.detailItem}>
                  <Text style={styles.detailLabel}>⏱️ Time:</Text>
                  <Text style={styles.detailValue}>{service.estimatedTime}</Text>
                </View>
                <View style={styles.detailItem}>
                  <Text style={styles.detailLabel}>💰 Cost:</Text>
                  <Text style={styles.detailValue}>{service.cost}</Text>
                </View>
              </View>
              <View style={styles.providersContainer}>
                <Text style={styles.providersTitle}>Available Providers:</Text>
                {service.providers.map((provider, index) => (
                  <TouchableOpacity
                    key={index}
                    style={styles.providerItem}
                    onPress={() => handleCallProvider('1800-123-4567')}
                  >
                    <Text style={styles.providerName}>• {provider}</Text>
                    <Text style={styles.callButton}>📞</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionButtons}>
            <TouchableOpacity style={styles.actionButton} onPress={handleEmergencyDaily}>
              <Text style={styles.actionIcon}>🚨</Text>
              <Text style={styles.actionText}>Emergency</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <Text style={styles.actionIcon}>📋</Text>
              <Text style={styles.actionText}>My Bookings</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <Text style={styles.actionIcon}>💬</Text>
              <Text style={styles.actionText}>Support</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Daily Tips */}
        <View style={styles.tipsSection}>
          <Text style={styles.tipsTitle}>🏠 Hyderabad Daily Service Tips</Text>
          <View style={styles.tipItem}>
            <Text style={styles.tipText}>• Book services in advance for better rates</Text>
          </View>
          <View style={styles.tipItem}>
            <Text style={styles.tipText}>• Verify service provider credentials</Text>
          </View>
          <View style={styles.tipItem}>
            <Text style={styles.tipText}>• Keep emergency contact numbers handy</Text>
          </View>
        </View>
      </ScrollView>

      {/* Booking Modal */}
      <Modal
        visible={showModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Book {selectedService}</Text>
            
            <TextInput
              style={styles.input}
              placeholder="Your Full Name"
              placeholderTextColor="#666"
            />
            
            <TextInput
              style={styles.input}
              placeholder="Phone Number"
              value={phoneNumber}
              onChangeText={setPhoneNumber}
              keyboardType="phone-pad"
              placeholderTextColor="#666"
            />
            
            <TextInput
              style={styles.input}
              placeholder="Complete Address"
              value={address}
              onChangeText={setAddress}
              placeholderTextColor="#666"
            />
            
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Additional requirements (optional)"
              value={description}
              onChangeText={setDescription}
              multiline
              numberOfLines={3}
              placeholderTextColor="#666"
            />

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.modalButton, styles.cancelButton]}
                onPress={() => setShowModal(false)}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalButton, styles.confirmButton]}
                onPress={handleBookService}
              >
                <Text style={styles.confirmButtonText}>Book Now</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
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
    marginTop: 5,
  },
  servicesContainer: {
    padding: 15,
  },
  serviceCard: {
    backgroundColor: '#F8F9FA',
    borderRadius: 15,
    padding: 20,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  serviceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  serviceIcon: {
    fontSize: 30,
    marginRight: 15,
  },
  serviceInfo: {
    flex: 1,
  },
  serviceTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  serviceSubtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 2,
  },
  serviceDescription: {
    fontSize: 14,
    color: '#475569',
    marginBottom: 10,
    lineHeight: 20,
  },
  serviceDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  detailItem: {
    flex: 1,
    alignItems: 'center',
  },
  detailLabel: {
    fontSize: 12,
    color: '#7F8C8D',
  },
  detailValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2C3E50',
  },
  providersContainer: {
    marginTop: 10,
  },
  providersTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 5,
  },
  providerItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 5,
  },
  providerName: {
    fontSize: 12,
    color: '#7F8C8D',
    flex: 1,
  },
  callButton: {
    fontSize: 16,
    color: '#3498DB',
  },
  quickActions: {
    padding: 15,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 15,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionButton: {
    flex: 1,
    backgroundColor: '#F8F9FA',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginHorizontal: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2.22,
    elevation: 3,
  },
  actionIcon: {
    fontSize: 24,
    marginBottom: 5,
  },
  actionText: {
    fontSize: 12,
    color: '#1F2937',
    textAlign: 'center',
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
    color: '#1F2937',
    marginBottom: 15,
  },
  tipItem: {
    marginBottom: 8,
  },
  tipText: {
    fontSize: 14,
    color: '#475569',
    lineHeight: 20,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 30,
    width: '90%',
    maxWidth: 400,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#BDC3C7',
    borderRadius: 10,
    padding: 15,
    fontSize: 16,
    marginBottom: 15,
    color: '#1F2937',
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  homeButton: {
    backgroundColor: '#4A90E2',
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
  modalButton: {
    flex: 1,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    backgroundColor: '#FF6B35',
  },
  cancelButton: {
    flex: 1,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
  },
  cancelButtonText: {
    color: '#6B7280',
    fontSize: 16,
    fontWeight: 'bold',
  },
  confirmButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
