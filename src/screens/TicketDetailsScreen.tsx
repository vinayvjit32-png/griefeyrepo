import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  SafeAreaView,
  StatusBar,
  Alert,
} from 'react-native';
import { NavigationProp, RouteProp } from '@react-navigation/native';
import { ticketDetailsStyles, colors } from '../styles/styles';
import { DatabaseService, Grievance } from '../utils/DatabaseService';
import { formatDate } from '../utils/constants';

export interface TicketDetailsScreenProps {
  navigation: NavigationProp<any>;
  route: RouteProp<{ params: { grievance: Grievance } }, 'params'>;
}

const TicketDetailsScreen: React.FC<TicketDetailsScreenProps> = ({ 
  navigation, 
  route 
}) => {
  const { grievance: initialGrievance } = route.params;
  const [grievance, setGrievance] = useState<Grievance>(initialGrievance);

  const handleLike = async () => {
    try {
      const newLikes = grievance.likes + 1;
      await DatabaseService.updateGrievanceInteraction(
        grievance.id,
        newLikes,
        grievance.upvotes
      );
      setGrievance(prev => ({ ...prev, likes: newLikes }));
    } catch (error) {
      console.error('Error updating likes:', error);
      Alert.alert('Error', 'Failed to update likes');
    }
  };

  const handleUpvote = async () => {
    try {
      const newUpvotes = grievance.upvotes + 1;
      await DatabaseService.updateGrievanceInteraction(
        grievance.id,
        grievance.likes,
        newUpvotes
      );
      setGrievance(prev => ({ ...prev, upvotes: newUpvotes }));
    } catch (error) {
      console.error('Error updating upvotes:', error);
      Alert.alert('Error', 'Failed to update upvotes');
    }
  };

  const getStatusStyle = () => {
    switch (grievance.status) {
      case 'submitted':
        return [ticketDetailsStyles.status, { backgroundColor: colors.primary }];
      case 'pending':
        return [ticketDetailsStyles.status, { backgroundColor: colors.warning }];
      case 'closed':
        return [ticketDetailsStyles.status, { backgroundColor: colors.success }];
      default:
        return [ticketDetailsStyles.status, { backgroundColor: colors.textSecondary }];
    }
  };

  const renderDetailRow = (label: string, value: string) => (
    <View style={ticketDetailsStyles.detailRow}>
      <Text style={ticketDetailsStyles.detailLabel}>{label}</Text>
      <Text style={ticketDetailsStyles.detailValue}>{value}</Text>
    </View>
  );

  const renderImageGallery = () => {
    if (!grievance.images || grievance.images.length === 0) {
      return null;
    }

    return (
      <View style={ticketDetailsStyles.imageGallery}>
        <Text style={ticketDetailsStyles.detailLabel}>Attached Images</Text>
        <View style={ticketDetailsStyles.imageGrid}>
          {grievance.images.map((imageUri, index) => (
            <Image
              key={index}
              source={{ uri: imageUri }}
              style={ticketDetailsStyles.galleryImage}
              resizeMode="cover"
            />
          ))}
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={ticketDetailsStyles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      
      <ScrollView style={ticketDetailsStyles.scrollView}>
        {/* Header Card */}
        <View style={ticketDetailsStyles.header}>
          <Text style={ticketDetailsStyles.tokenId}>
            {grievance.tokenId}
          </Text>
          <Text style={getStatusStyle()}>
            {grievance.status}
          </Text>
          <Text style={ticketDetailsStyles.detailValue}>
            {grievance.title}
          </Text>
        </View>

        {/* Details Card */}
        <View style={ticketDetailsStyles.detailsCard}>
          <Text style={ticketDetailsStyles.sectionTitle}>
            Grievance Details
          </Text>
          
          {renderDetailRow('Department', grievance.department)}
          {renderDetailRow('Mobile Number', grievance.mobileNo)}
          {renderDetailRow('Submitted On', formatDate(grievance.submittedAt))}
          {renderDetailRow('Last Updated', formatDate(grievance.updatedAt))}
          
          <View style={ticketDetailsStyles.detailRow}>
            <Text style={ticketDetailsStyles.detailLabel}>Description</Text>
            <Text style={[ticketDetailsStyles.detailValue, { marginTop: 4, lineHeight: 22 }]}>
              {grievance.description}
            </Text>
          </View>

          {renderImageGallery()}
        </View>

        {/* Interactions Card */}
        <View style={ticketDetailsStyles.interactionsCard}>
          <Text style={ticketDetailsStyles.sectionTitle}>
            Community Response
          </Text>
          
          <View style={ticketDetailsStyles.interactionRow}>
            <TouchableOpacity
              style={ticketDetailsStyles.interactionButton}
              onPress={handleLike}
            >
              <Text style={{ fontSize: 24 }}>❤️</Text>
              <Text style={ticketDetailsStyles.interactionCount}>
                {grievance.likes} Likes
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={ticketDetailsStyles.interactionButton}
              onPress={handleUpvote}
            >
              <Text style={{ fontSize: 24 }}>👍</Text>
              <Text style={ticketDetailsStyles.interactionCount}>
                {grievance.upvotes} Upvotes
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default TicketDetailsScreen;