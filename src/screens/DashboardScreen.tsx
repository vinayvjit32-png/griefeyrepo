import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { NavigationProp, useFocusEffect } from '@react-navigation/native';
import { dashboardStyles, colors, commonStyles } from '../styles/styles';
import { DatabaseService, Grievance } from '../utils/DatabaseService';
import { formatDate } from '../utils/constants';

interface DashboardScreenProps {
  navigation: NavigationProp<any>;
}

const DashboardScreen: React.FC<DashboardScreenProps> = ({ navigation }) => {
  const [grievances, setGrievances] = useState<Grievance[]>([]);
  const [statusCounts, setStatusCounts] = useState({
    submitted: 0,
    pending: 0,
    closed: 0,
  });
  const [refreshing, setRefreshing] = useState(false);

  const loadGrievances = async () => {
    try {
      const allGrievances = await DatabaseService.getAllGrievances();
      setGrievances(allGrievances);
      
      // Calculate status counts
      const counts = {
        submitted: allGrievances.filter(g => g.status === 'submitted').length,
        pending: allGrievances.filter(g => g.status === 'pending').length,
        closed: allGrievances.filter(g => g.status === 'closed').length,
      };
      setStatusCounts(counts);
    } catch (error) {
      console.error('Error loading grievances:', error);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadGrievances();
    setRefreshing(false);
  };

  const handleLike = async (grievance: Grievance) => {
    try {
      const newLikes = grievance.likes + 1;
      await DatabaseService.updateGrievanceInteraction(
        grievance.id,
        newLikes,
        grievance.upvotes
      );
      await loadGrievances();
    } catch (error) {
      console.error('Error updating likes:', error);
    }
  };

  const handleUpvote = async (grievance: Grievance) => {
    try {
      const newUpvotes = grievance.upvotes + 1;
      await DatabaseService.updateGrievanceInteraction(
        grievance.id,
        grievance.likes,
        newUpvotes
      );
      await loadGrievances();
    } catch (error) {
      console.error('Error updating upvotes:', error);
    }
  };

  const handleViewDetails = (grievance: Grievance) => {
    navigation.navigate('TicketDetails', { grievance });
  };

  const handleSubmitGrievance = () => {
    navigation.navigate('SubmitGrievance');
  };

  useFocusEffect(
    useCallback(() => {
      loadGrievances();
    }, [])
  );

  const renderStatusBox = (status: 'submitted' | 'pending' | 'closed', count: number) => {
    const boxStyle = [
      dashboardStyles.statusBox,
      status === 'submitted' && dashboardStyles.submittedBox,
      status === 'pending' && dashboardStyles.pendingBox,
      status === 'closed' && dashboardStyles.closedBox,
    ];

    const textColor = 
      status === 'submitted' ? colors.primary :
      status === 'pending' ? colors.warning :
      colors.success;

    return (
      <View style={boxStyle}>
        <Text style={[dashboardStyles.statusNumber, { color: textColor }]}>
          {count}
        </Text>
        <Text style={[dashboardStyles.statusLabel, { color: textColor }]}>
          {status}
        </Text>
      </View>
    );
  };

  const renderTicketCard = (grievance: Grievance) => {
    const statusStyle = [
      dashboardStyles.status,
      grievance.status === 'submitted' && dashboardStyles.statusSubmitted,
      grievance.status === 'pending' && dashboardStyles.statusPending,
      grievance.status === 'closed' && dashboardStyles.statusClosed,
    ];

    return (
      <View key={grievance.id} style={dashboardStyles.ticketCard}>
        <View style={dashboardStyles.ticketHeader}>
          <Text style={dashboardStyles.tokenId}>{grievance.tokenId}</Text>
          <Text style={statusStyle}>{grievance.status}</Text>
        </View>
        
        <Text style={dashboardStyles.ticketTitle}>{grievance.title}</Text>
        <Text style={dashboardStyles.ticketDepartment}>
          Department: {grievance.department}
        </Text>
        <Text style={dashboardStyles.ticketDepartment}>
          Submitted: {formatDate(grievance.submittedAt)}
        </Text>
        
        <View style={dashboardStyles.interactionRow}>
          <View style={{ flexDirection: 'row' }}>
            <TouchableOpacity
              style={dashboardStyles.interactionButton}
              onPress={() => handleLike(grievance)}
            >
              <Text>❤️</Text>
              <Text style={dashboardStyles.interactionText}>
                {grievance.likes}
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={dashboardStyles.interactionButton}
              onPress={() => handleUpvote(grievance)}
            >
              <Text>👍</Text>
              <Text style={dashboardStyles.interactionText}>
                {grievance.upvotes}
              </Text>
            </TouchableOpacity>
          </View>
          
          <TouchableOpacity
            style={dashboardStyles.viewDetailsButton}
            onPress={() => handleViewDetails(grievance)}
          >
            <Text style={{ color: colors.surface, fontWeight: '600' }}>
              View Details
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={dashboardStyles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.primary} />
      
      {/* Status Overview */}
      <View style={dashboardStyles.statusContainer}>
        {renderStatusBox('submitted', statusCounts.submitted)}
        {renderStatusBox('pending', statusCounts.pending)}
        {renderStatusBox('closed', statusCounts.closed)}
      </View>
      
      <ScrollView
        style={{ flex: 1 }}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {grievances.length === 0 ? (
          <View style={{ padding: 40, alignItems: 'center' }}>
            <Text style={{ fontSize: 16, color: colors.textSecondary, textAlign: 'center' }}>
              No grievances found.{'\n'}Submit your first grievance to get started.
            </Text>
          </View>
        ) : (
          grievances.map(renderTicketCard)
        )}
      </ScrollView>
      
      {/* Submit Grievance Button */}
      <TouchableOpacity
        style={dashboardStyles.submitButton}
        onPress={handleSubmitGrievance}
      >
        <Text style={commonStyles.buttonText}>Submit New Grievance</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default DashboardScreen;