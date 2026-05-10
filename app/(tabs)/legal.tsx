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

export default function LegalScreen() {
  const [selectedService, setSelectedService] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [description, setDescription] = useState('');
  const router = useRouter();

  const legalServices = [
    {
      id: 'property',
      title: 'ఆస్తి పత్రాలు',
      subtitle: 'Property Documents',
      icon: '📋',
      description: 'Property registration, title verification, documentation',
      providers: ['Hyderabad Registration Office', 'Legal Firms', 'Property Consultants']
    },
    {
      id: 'will',
      title: 'వీల్ రచన',
      subtitle: 'Will Creation',
      icon: '📝',
      description: 'Draft and register legal wills',
      providers: ['Law Firms', 'Notary Services', 'Legal Advisors']
    },
    {
      id: 'power',
      title: 'పవర్ ఆఫ్ అటార్నీ',
      subtitle: 'Power of Attorney',
      icon: '⚖️',
      description: 'Create and register power of attorney documents',
      providers: ['Legal Consultants', 'Notary Public', 'Court Services']
    },
    {
      id: 'consultation',
      title: 'చట్టపరమైన సలహా',
      subtitle: 'Legal Consultation',
      icon: '👨‍⚖️',
      description: 'Expert legal advice for various matters',
      providers: ['Senior Advocates', 'Legal Experts', 'Law Firms']
    },
    {
      id: 'disputes',
      title: 'వివాదాల పరిష్కారం',
      subtitle: 'Dispute Resolution',
      icon: '⚖️',
      description: 'Mediation and legal dispute resolution',
      providers: ['Arbitration Centers', 'Mediation Services', 'Court Services']
    },
    {
      id: 'government',
      title: 'ప్రభుత్వ సేవలు',
      subtitle: 'Government Services',
      icon: '🏛️',
      description: 'Assistance with government documentation',
      providers: ['MeeSeva Centers', 'GHMC Office', 'Revenue Department']
    }
  ];

  const handleServicePress = (service: any) => {
    setSelectedService(service.title);
    setShowModal(true);
  };

  const handleSubmitRequest = () => {
    Alert.alert(
      'Legal Service Request',
      `Your request for ${selectedService} has been submitted. Our legal team will contact you within 24 hours.`,
      [
        { text: 'OK', onPress: () => {
          setShowModal(false);
          setDescription('');
        }}
      ]
    );
  };

  const handleGoHome = () => {
    router.push('/(tabs)');
  };

  const handleEmergencyLegal = () => {
    Alert.alert(
      'Emergency Legal Help',
      '24/7 Legal Helpline: +91 98765 43211\nTelangana State Legal Services: 1800-123-4568',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Call Helpline', onPress: () => console.log('Calling legal helpline') }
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
        <Text style={styles.headerTitle}>చట్టపరమైన సేవలు</Text>
        <Text style={styles.headerSubtitle}>Legal Services - Hyderabad</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.servicesContainer}>
          {legalServices.map((service) => (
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
                <Text style={styles.providersTitle}>Service Providers:</Text>
                {service.providers.map((provider, index) => (
                  <Text key={index} style={styles.providerName}>• {provider}</Text>
                ))}
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Legal Tips Section */}
        <View style={styles.tipsSection}>
          <Text style={styles.tipsTitle}>⚖️ Hyderabad Legal Tips</Text>
          <View style={styles.tipItem}>
            <Text style={styles.tipText}>• Keep all property documents in safe place</Text>
          </View>
          <View style={styles.tipItem}>
            <Text style={styles.tipText}>• Register all legal documents properly</Text>
          </View>
          <View style={styles.tipItem}>
            <Text style={styles.tipText}>• Consult legal experts before major decisions</Text>
          </View>
        </View>

        {/* Emergency Legal Help */}
        <TouchableOpacity style={styles.emergencyButton} onPress={handleEmergencyLegal}>
          <Text style={styles.emergencyText}>⚖️ Emergency Legal Help</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Request Modal */}
      <Modal
        visible={showModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Request {selectedService}</Text>
            
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Describe your legal requirements..."
              value={description}
              onChangeText={setDescription}
              multiline
              numberOfLines={4}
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
                onPress={handleSubmitRequest}
              >
                <Text style={styles.confirmButtonText}>Submit</Text>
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
    backgroundColor: '#4ECDC4',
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
  emergencyButton: {
    backgroundColor: '#E67E22',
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
  textArea: {
    height: 100,
    textAlignVertical: 'top',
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
    backgroundColor: '#4ECDC4',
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
