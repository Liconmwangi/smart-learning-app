import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

// Import components
import AssignmentCard from '../components/AssignmentsCard';
import ReelCard from '../components/ReelCard';

// Import data
import { mockAssignments, mockReels } from '../utils/mockData';

const HomeScreen = ({ route }) => {
  const userEmail = route.params?.userEmail || 'Student';
  
  const getTodayAssignments = () => {
    const today = new Date().toISOString().split('T')[0];
    return mockAssignments.filter(a => a.dueDate === today);
  };

  const getPendingCount = () => {
    return mockAssignments.filter(a => a.status === 'pending').length;
  };

  const todayAssignments = getTodayAssignments();

  return (
    <ScrollView style={styles.container}>
      {/* Welcome Section */}
      <View style={styles.welcomeSection}>
        <Text style={styles.welcomeText}>Welcome back,</Text>
        <Text style={styles.userName}>{userEmail.split('@')[0]}</Text>
      </View>

      {/* Stats Cards */}
      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Icon name="book-outline" size={30} color="#4A90E2" />
          <Text style={styles.statNumber}>{mockAssignments.length}</Text>
          <Text style={styles.statLabel}>Total Assignments</Text>
        </View>
        <View style={styles.statCard}>
          <Icon name="time-outline" size={30} color="#FFA500" />
          <Text style={styles.statNumber}>{getPendingCount()}</Text>
          <Text style={styles.statLabel}>Pending</Text>
        </View>
        <View style={styles.statCard}>
          <Icon name="play-circle-outline" size={30} color="#4CAF50" />
          <Text style={styles.statNumber}>{mockReels.length}</Text>
          <Text style={styles.statLabel}>Revision Reels</Text>
        </View>
      </View>

      {/* Today's Tasks */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Today's Tasks</Text>
        {todayAssignments.length > 0 ? (
          todayAssignments.map(assignment => (
            <AssignmentCard 
              key={assignment.id} 
              assignment={assignment}
              variant="compact"
            />
          ))
        ) : (
          <View style={styles.emptyState}>
            <Icon name="checkmark-circle-outline" size={50} color="#4CAF50" />
            <Text style={styles.emptyText}>No tasks due today!</Text>
            <Text style={styles.emptySubText}>Enjoy your day</Text>
          </View>
        )}
      </View>

      {/* Featured Reels */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Featured Revision Reels</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {mockReels.slice(0, 3).map(reel => (
            <ReelCard key={reel.id} reel={reel} variant="horizontal" />
          ))}
        </ScrollView>
      </View>

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.quickActions}>
          <TouchableOpacity style={styles.actionButton}>
            <Icon name="add-circle-outline" size={24} color="#4A90E2" />
            <Text style={styles.actionText}>New Assignment</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Icon name="camera-outline" size={24} color="#4A90E2" />
            <Text style={styles.actionText}>Create Reel</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  welcomeSection: {
    padding: 20,
    backgroundColor: '#fff',
  },
  welcomeText: {
    fontSize: 16,
    color: '#666',
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 5,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 20,
    backgroundColor: '#fff',
    marginTop: 1,
  },
  statCard: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 5,
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  section: {
    backgroundColor: '#fff',
    marginTop: 10,
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 15,
  },
  emptyState: {
    alignItems: 'center',
    padding: 30,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginTop: 10,
  },
  emptySubText: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  actionButton: {
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#f8f9fa',
    borderRadius: 10,
    width: '45%',
  },
  actionText: {
    marginTop: 5,
    color: '#4A90E2',
    fontSize: 14,
  },
});

export default HomeScreen;