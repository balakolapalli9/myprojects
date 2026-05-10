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

export default function FinancialScreen() {
  const [selectedService, setSelectedService] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [amount, setAmount] = useState('');
  const [details, setDetails] = useState('');
  const router = useRouter();

  const financialServices = [
    {
      id: 'bills',
      title: 'బిల్లు చెల్లింపులు',
      subtitle: 'Bill Payments',
      icon: '💳',
      description: 'Pay electricity, water, phone, and other bills',
      providers: ['GHMC', 'Telangana Electricity', 'Airtel', 'Jio', 'BSNL']
    },
    {
      id: 'banking',
      title: 'బ్యాంకింగ్ సహాయం',
      subtitle: 'Banking Assistance',
      icon: '🏦',
      description: 'Help with banking operations and transactions',
      providers: ['SBI', 'HDFC', 'ICICI', 'Axis Bank', 'Union Bank']
    },
    {
      id: 'tax',
      title: 'పన్ను దాఖలు',
      subtitle: 'Tax Filing',
      icon: '📊',
      description: 'Income tax, property tax filing assistance',
      providers: ['Income Tax Department', 'GHMC Tax', 'CA Firms', 'Tax Consultants']
    },
    {
      id: 'investment',
      title: 'పెట్టుబడుల నిర్వహణ',
      subtitle: 'Investment Management',
      icon: '📈',
      description: 'Manage and track your investments',
      providers: ['Mutual Funds', 'Fixed Deposits', 'Stock Market', 'Gold Bonds']
    },
    {
      id: 'insurance',
      title: 'భీమా సేవలు',
      subtitle: 'Insurance Services',
      icon: '🛡️',
      description: 'Health, life, property insurance assistance',
      providers: ['LIC', 'ICICI Prudential', 'HDFC Life', 'Bajaj Allianz']
    },
    {
      id: 'pension',
      title: 'పెన్షన్ సేవలు',
      subtitle: 'Pension Services',
      icon: '👴',
      description: 'Pension applications and related services',
      providers: ['EPFO', 'NPS', 'State Pension Schemes', 'Senior Citizen Benefits']
    }
  ];

  const handleServicePress = (service: any) => {
    setSelectedService(service.title);
    setShowModal(true);
  };

  const handleSubmitRequest = () => {
    Alert.alert(
      'Financial Service Request',
      `Your request for ${selectedService} has been submitted. Our financial advisor will contact you within 24 hours.`,
      [
        { text: 'OK', onPress: () => {
          setShowModal(false);
          setAmount('');
          setDetails('');
        }}
      ]
    );
  };

  const handleGoHome = () => {
    router.push('/(tabs)');
  };

  const handleFraudAlert = () => {
    Alert.alert(
      'Financial Fraud Alert',
      'If you suspect financial fraud:\n\n• Call 1930 - Cyber Crime Helpline\n• Call 1800-123-4569 - Our Fraud Team\n• Report immediately to your bank',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Call 1930', onPress: () => console.log('Calling cyber crime') }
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
        <Text style={styles.headerTitle}>ఆర్థిక సేవలు</Text>
        <Text style={styles.headerSubtitle}>Financial Services - Hyderabad</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.servicesContainer}>
          {financialServices.map((service) => (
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

        {/* Financial Tips Section */}
        <View style={styles.tipsSection}>
          <Text style={styles.tipsTitle}>💰 Hyderabad Financial Tips</Text>
          <View style={styles.tipItem}>
            <Text style={styles.tipText}>• Never share OTP or banking passwords</Text>
          </View>
          <View style={styles.tipItem}>
            <Text style={styles.tipText}>• Verify all financial requests with children</Text>
          </View>
          <View style={styles.tipItem}>
            <Text style={styles.tipText}>• Keep all financial documents secure</Text>
          </View>
        </View>

        {/* Fraud Alert Button */}
        <TouchableOpacity style={styles.fraudButton} onPress={handleFraudAlert}>
          <Text style={styles.fraudText}>🚨 Report Financial Fraud</Text>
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
              style={styles.input}
              placeholder="Amount (if applicable)"
              value={amount}
              onChangeText={setAmount}
              keyboardType="numeric"
              placeholderTextColor="#666"
            />
            
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Describe your requirements..."
              value={details}
              onChangeText={setDetails}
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
    backgroundColor: '#45B7D1',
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
  fraudButton: {
    backgroundColor: '#E74C3C',
    margin: 15,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  fraudText: {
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
    backgroundColor: '#45B7D1',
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
