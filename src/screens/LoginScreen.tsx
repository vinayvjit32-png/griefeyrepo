import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  StatusBar,
  SafeAreaView,
} from 'react-native';
import { NavigationProp } from '@react-navigation/native';
import { loginStyles, colors, commonStyles } from '../styles/styles';
import { validateMobileNumber } from '../utils/constants';
import { DatabaseService } from '../utils/DatabaseService';

interface LoginScreenProps {
  navigation: NavigationProp<any>;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ navigation }) => {
  const [mobileNumber, setMobileNumber] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!mobileNumber) {
      Alert.alert('Error', 'Please enter your mobile number');
      return;
    }

    if (!validateMobileNumber(mobileNumber)) {
      Alert.alert('Error', 'Please enter a valid 10-digit mobile number');
      return;
    }

    setLoading(true);
    try {
      await DatabaseService.saveCurrentUser(mobileNumber);
      navigation.navigate('Dashboard');
    } catch (error) {
      Alert.alert('Error', 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={loginStyles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.primary} />
      <View style={loginStyles.container}>
        <Text style={loginStyles.logo}>Grievance Portal</Text>
        
        <View style={loginStyles.form}>
          <Text style={loginStyles.inputLabel}>Mobile Number</Text>
          <TextInput
            style={loginStyles.input}
            placeholder="Enter 10-digit mobile number"
            placeholderTextColor={colors.textSecondary}
            value={mobileNumber}
            onChangeText={setMobileNumber}
            keyboardType="phone-pad"
            maxLength={10}
            autoCapitalize="none"
            autoCorrect={false}
          />
          
          <TouchableOpacity
            style={[
              loginStyles.button,
              { opacity: loading ? 0.7 : 1 }
            ]}
            onPress={handleLogin}
            disabled={loading}
          >
            <Text style={commonStyles.buttonText}>
              {loading ? 'Logging in...' : 'Login'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default LoginScreen;