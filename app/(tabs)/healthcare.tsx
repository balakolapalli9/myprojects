import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    Alert,
    Modal,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HealthcareScreen() {
  const [selectedService, setSelectedService] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [appointmentDate, setAppointmentDate] = useState('');
  const [appointmentTime, setAppointmentTime] = useState('');
  const router = useRouter();

  const healthcareServices = [
    {
      id: 'doctor',
      title: 'డాక్టర్ నియామకాలు',
      subtitle: 'Doctor Appointments',
      icon: '👨‍⚕️',
      description: 'Book appointments with top doctors in Hyderabad',
      providers: ['Apollo Hospitals', 'Yashoda Hospitals', 'Care Hospitals', 'KIMS Hospitals']
    },
    {
      id: 'medicine',
      title: 'మందుల డెలివరీ',
      subtitle: 'Medicine Delivery',
      icon: '💊',
      description: 'Get medicines delivered to your doorstep',
      providers: ['Apollo Pharmacy', 'MedPlus', 'NetMeds', 'PharmEasy']
    },
    {
      id: 'emergency',
      title: 'అత్యవసర సేవలు',
      subtitle: 'Emergency Care',
      icon: '🚑',
      description: '24/7 emergency medical services',
      providers: ['108 Ambulance', 'Emergency Rooms', 'ICU Services', 'Home Nursing']
    },
    {
      id: 'checkup',
      title: 'ఆరోగ్య పరీక్షలు',
      subtitle: 'Health Checkups',
      icon: '🩺',
      description: 'Complete health checkup packages',
      providers: ['Full Body Checkup', 'Heart Checkup', 'Diabetes Checkup', 'Cancer Screening']
    },
    {
      id: 'specialist',
      title: 'ప్రత్యేక వైద్యులు',
      subtitle: 'Specialist Doctors',
      icon: '🏥',
      description: 'Consult with medical specialists',
      providers: ['Cardiologists', 'Neurologists', 'Orthopedics', 'Pediatricians']
    },
    {
      id: 'homecare',
      title: 'హోమ్ కేర్',
      subtitle: 'Home Care Services',
      icon: '🏡',
      description: 'Medical care at your home',
      providers: ['Home Nursing', 'Physiotherapy', 'Elder Care', 'Post Surgery Care']
    }
  ];

  const handleServicePress = (service: any) => {
    setSelectedService(service.title);
    setShowModal(true);
  };

  const handleCallProvider = (providerName: string, phoneNumber: string) => {
    Alert.alert(
      `Call ${providerName}`,
      `Call ${providerName} at ${phoneNumber}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Call Now', onPress: () => {
          console.log(`Calling ${phoneNumber}`);
        }}
      ]
    );
  };

  const handleBookAppointment = () => {
    if (!appointmentDate.trim() || !appointmentTime.trim()) {
      Alert.alert('Missing Information', 'Please select both date and time for your appointment.');
      return;
    }

    Alert.alert(
      'Appointment Booked Successfully',
      `Your ${selectedService} appointment has been confirmed!\n\n📅 Date: ${appointmentDate}\n⏰ Time: ${appointmentTime}\n\nOur healthcare coordinator will call you to confirm the details.\n\nEstimated cost: ₹500-2000`,
      [
        { text: 'OK', onPress: () => {
          setShowModal(false);
          setAppointmentDate('');
          setAppointmentTime('');
          Alert.alert('Confirmed', 'Appointment booked! You will receive a confirmation call within 30 minutes.');
        }}
      ]
    );
  };

  
  const handleEmergencyCall = () => {
    Alert.alert(
      'Emergency Medical Services',
      '108 - Ambulance\n102 - Medical Emergency\n+91 98765 43210 - Our Emergency Helpline',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Call 108', onPress: () => console.log('Calling 108') },
        { text: 'Call Helpline', onPress: () => console.log('Calling helpline') }
      ]
    );
  };

  const handleGoHome = () => {
    router.push('/(tabs)');
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Home Button */}
      <TouchableOpacity style={styles.homeButton} onPress={handleGoHome}>
        <Text style={styles.homeButtonText}>🏠 Home</Text>
      </TouchableOpacity>
      
      <View style={styles.header}>
        <Text style={styles.headerTitle}>వైద్య సేవలు</Text>
        <Text style={styles.headerSubtitle}>Healthcare Services - Hyderabad</Text>
      </View>

      {/* Emergency Button */}
      <TouchableOpacity style={styles.emergencyButton} onPress={handleEmergencyCall}>
        <Text style={styles.emergencyText}>🚑 EMERGENCY 108</Text>
      </TouchableOpacity>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.servicesContainer}>
          {healthcareServices.map((service) => (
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
              <View style={styles.providersContainer}>
                <Text style={styles.providersTitle}>Available Providers:</Text>
                {service.providers.map((provider, index) => (
                  <TouchableOpacity
                    key={index}
                    style={styles.providerItem}
                    onPress={() => handleCallProvider(provider, '1800-123-4567')}
                  >
                    <Text style={styles.providerName}>• {provider}</Text>
                    <Text style={styles.callButton}>📞</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Health Tips Section */}
        <View style={styles.tipsSection}>
          <Text style={styles.tipsTitle}>🏥 Hyderabad Health Tips</Text>
          <View style={styles.tipItem}>
            <Text style={styles.tipText}>• Stay hydrated in Hyderabad's climate</Text>
          </View>
          <View style={styles.tipItem}>
            <Text style={styles.tipText}>• Regular health checkups every 6 months</Text>
          </View>
          <View style={styles.tipItem}>
            <Text style={styles.tipText}>• Keep emergency numbers handy</Text>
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
              placeholder="Select Date (DD/MM/YYYY)"
              value={appointmentDate}
              onChangeText={setAppointmentDate}
              placeholderTextColor="#666"
            />
            
            <TextInput
              style={styles.input}
              placeholder="Select Time (HH:MM)"
              value={appointmentTime}
              onChangeText={setAppointmentTime}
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
                onPress={handleBookAppointment}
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
    backgroundColor: '#F8F9FA',
  },
  header: {
    backgroundColor: '#FF6B6B',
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
  emergencyButton: {
    backgroundColor: '#E74C3C',
    margin: 15,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  emergencyText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  servicesContainer: {
    padding: 15,
  },
  serviceCard: {
    backgroundColor: '#FFFFFF',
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
    color: '#2C3E50',
  },
  serviceSubtitle: {
    fontSize: 14,
    color: '#7F8C8D',
    marginTop: 2,
  },
  serviceDescription: {
    fontSize: 14,
    color: '#34495E',
    marginBottom: 10,
    lineHeight: 20,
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
  providerName: {
    fontSize: 12,
    color: '#7F8C8D',
    marginLeft: 10,
    marginVertical: 2,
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
    color: '#2C3E50',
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
    color: '#2C3E50',
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  modalButton: {
    flex: 1,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginHorizontal: 10,
  },
  cancelButton: {
    backgroundColor: '#ECF0F1',
  },
  confirmButton: {
    backgroundColor: '#FF6B6B',
  },
  cancelButtonText: {
    color: '#2C3E50',
    fontSize: 16,
    fontWeight: 'bold',
  },
  confirmButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  providerItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 5,
  },
  callButton: {
    fontSize: 16,
    color: '#3498DB',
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
