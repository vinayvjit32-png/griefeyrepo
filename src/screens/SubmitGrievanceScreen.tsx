import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  Image,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { NavigationProp } from '@react-navigation/native';
import { launchImageLibrary, ImagePickerResponse } from 'react-native-image-picker';
import { submitGrievanceStyles, colors, commonStyles } from '../styles/styles';
import { departments } from '../utils/constants';
import { DatabaseService } from '../utils/DatabaseService';

interface SubmitGrievanceScreenProps {
  navigation: NavigationProp<any>;
}

const SubmitGrievanceScreen: React.FC<SubmitGrievanceScreenProps> = ({ 
  navigation 
}) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('');
  const [images, setImages] = useState<string[]>([]);
  const [showDepartmentDropdown, setShowDepartmentDropdown] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleImagePicker = () => {
    const options = {
      mediaType: 'photo' as const,
      includeBase64: false,
      maxHeight: 2000,
      maxWidth: 2000,
    };

    launchImageLibrary(options, (response: ImagePickerResponse) => {
      if (response.didCancel || response.errorMessage) {
        return;
      }

      if (response.assets && response.assets[0]) {
        const imageUri = response.assets[0].uri;
        if (imageUri) {
          setImages(prev => [...prev, imageUri]);
        }
      }
    });
  };

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async () => {
    if (!title.trim()) {
      Alert.alert('Error', 'Please enter a title for your grievance');
      return;
    }

    if (!description.trim()) {
      Alert.alert('Error', 'Please enter a description');
      return;
    }

    if (!selectedDepartment) {
      Alert.alert('Error', 'Please select a department');
      return;
    }

    setLoading(true);
    try {
      const currentUser = await DatabaseService.getCurrentUser();
      if (!currentUser) {
        Alert.alert('Error', 'User session expired. Please login again.');
        navigation.navigate('Login');
        return;
      }

      const grievanceData = {
        mobileNo: currentUser,
        title: title.trim(),
        description: description.trim(),
        department: selectedDepartment,
        images,
        status: 'submitted' as const,
        likes: 0,
        upvotes: 0,
      };

      const savedGrievance = await DatabaseService.saveGrievance(grievanceData);
      
      Alert.alert(
        'Success',
        `Your grievance has been submitted successfully!\n\nToken ID: ${savedGrievance.tokenId}`,
        [
          {
            text: 'OK',
            onPress: () => navigation.navigate('Dashboard'),
          },
        ]
      );
    } catch (error) {
      console.error('Error submitting grievance:', error);
      Alert.alert('Error', 'Failed to submit grievance. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const renderDepartmentDropdown = () => {
    if (!showDepartmentDropdown) {
      return (
        <TouchableOpacity
          style={submitGrievanceStyles.dropdown}
          onPress={() => setShowDepartmentDropdown(true)}
        >
          <Text style={submitGrievanceStyles.dropdownText}>
            {selectedDepartment || 'Select Department'}
          </Text>
        </TouchableOpacity>
      );
    }

    return (
      <View style={[submitGrievanceStyles.dropdown, { maxHeight: 200 }]}>
        <ScrollView>
          {departments.map((dept, index) => (
            <TouchableOpacity
              key={index}
              style={{ padding: 12, borderBottomWidth: 1, borderBottomColor: colors.border }}
              onPress={() => {
                setSelectedDepartment(dept);
                setShowDepartmentDropdown(false);
              }}
            >
              <Text style={submitGrievanceStyles.dropdownText}>{dept}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    );
  };

  const renderImagePreview = () => {
    if (images.length === 0) return null;

    return (
      <View style={submitGrievanceStyles.imagePreview}>
        {images.map((imageUri, index) => (
          <TouchableOpacity
            key={index}
            onPress={() => removeImage(index)}
            style={{ position: 'relative' }}
          >
            <Image
              source={{ uri: imageUri }}
              style={submitGrievanceStyles.imageItem}
              resizeMode="cover"
            />
            <View
              style={{
                position: 'absolute',
                top: -5,
                right: -5,
                backgroundColor: colors.error,
                borderRadius: 10,
                width: 20,
                height: 20,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Text style={{ color: colors.surface, fontSize: 12, fontWeight: 'bold' }}>
                ×
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    );
  };

  return (
    <SafeAreaView style={submitGrievanceStyles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      
      <ScrollView style={submitGrievanceStyles.scrollView}>
        <View style={submitGrievanceStyles.form}>
          {/* Title Input */}
          <View style={submitGrievanceStyles.inputGroup}>
            <Text style={submitGrievanceStyles.label}>Title *</Text>
            <TextInput
              style={submitGrievanceStyles.input}
              placeholder="Enter grievance title"
              placeholderTextColor={colors.textSecondary}
              value={title}
              onChangeText={setTitle}
              autoCapitalize="sentences"
            />
          </View>

          {/* Department Selection */}
          <View style={submitGrievanceStyles.inputGroup}>
            <Text style={submitGrievanceStyles.label}>Submit to Department *</Text>
            {renderDepartmentDropdown()}
          </View>

          {/* Description Input */}
          <View style={submitGrievanceStyles.inputGroup}>
            <Text style={submitGrievanceStyles.label}>Description *</Text>
            <TextInput
              style={submitGrievanceStyles.textArea}
              placeholder="Describe your grievance in detail"
              placeholderTextColor={colors.textSecondary}
              value={description}
              onChangeText={setDescription}
              multiline
              textAlignVertical="top"
              autoCapitalize="sentences"
            />
          </View>

          {/* Image Upload Section */}
          <View style={submitGrievanceStyles.imageSection}>
            <Text style={submitGrievanceStyles.label}>
              Attach Images (Optional)
            </Text>
            
            <TouchableOpacity
              style={submitGrievanceStyles.imageButton}
              onPress={handleImagePicker}
            >
              <Text style={submitGrievanceStyles.imageButtonText}>
                📷 Add Photo
              </Text>
            </TouchableOpacity>
            
            {renderImagePreview()}
          </View>

          {/* Submit Button */}
          <TouchableOpacity
            style={[
              submitGrievanceStyles.submitButton,
              { opacity: loading ? 0.7 : 1 }
            ]}
            onPress={handleSubmit}
            disabled={loading}
          >
            <Text style={commonStyles.buttonText}>
              {loading ? 'Submitting...' : 'Submit Grievance'}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default SubmitGrievanceScreen;