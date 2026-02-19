import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

const AssignmentCard = ({ assignment, onStatusChange, variant = 'full' }) => {
  const getStatusColor = (status) => {
    switch(status) {
      case 'pending': return '#FFA500';
      case 'in_progress': return '#4A90E2';
      case 'completed': return '#4CAF50';
      case 'overdue': return '#FF4444';
      default: return '#999';
    }
  };

  if (variant === 'compact') {
    return (
      <TouchableOpacity style={styles.compactCard}>
        <View style={styles.compactInfo}>
          <Text style={styles.compactTitle}>{assignment.title}</Text>
          <Text style={styles.compactSubject}>{assignment.subject}</Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor(assignment.status) }]}>
          <Text style={styles.statusText}>{assignment.status.replace('_', ' ')}</Text>
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <View style={styles.fullCard}>
      <View style={styles.assignmentHeader}>
        <Text style={styles.assignmentTitle}>{assignment.title}</Text>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor(assignment.status) }]}>
          <Text style={styles.statusText}>{assignment.status.replace('_', ' ')}</Text>
        </View>
      </View>
      
      <Text style={styles.assignmentSubject}>{assignment.subject} • {assignment.teacher}</Text>
      <Text style={styles.assignmentDesc}>{assignment.description}</Text>
      
      <View style={styles.assignmentFooter}>
        <View style={styles.dueDate}>
          <Icon name="calendar-outline" size={16} color="#666" />
          <Text style={styles.dueDateText}>Due: {assignment.dueDate}</Text>
        </View>
        
        {assignment.attachments.length > 0 && (
          <View style={styles.attachments}>
            <Icon name="attach-outline" size={16} color="#666" />
            <Text style={styles.attachmentText}>{assignment.attachments.length} file(s)</Text>
          </View>
        )}
      </View>

      {onStatusChange && (
        <View style={styles.actionButtons}>
          <TouchableOpacity 
            style={[styles.actionButton, styles.markButton]}
            onPress={() => onStatusChange(assignment.id, 'completed')}
          >
            <Icon name="checkmark-outline" size={20} color="#4CAF50" />
            <Text style={styles.markButtonText}>Mark Done</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={[styles.actionButton, styles.commentButton]}>
            <Icon name="chatbubble-outline" size={20} color="#4A90E2" />
            <Text style={styles.commentButtonText}>Add Comment</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  // Compact Card Styles
  compactCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#f8f9fa',
    borderRadius: 10,
    marginBottom: 10,
  },
  compactInfo: {
    flex: 1,
  },
  compactTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
  },
  compactSubject: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  
  // Full Card Styles
  fullCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  assignmentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  assignmentTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    flex: 1,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginLeft: 10,
  },
  statusText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '500',
  },
  assignmentSubject: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  assignmentDesc: {
    fontSize: 14,
    color: '#333',
    marginBottom: 10,
  },
  assignmentFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  dueDate: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dueDateText: {
    marginLeft: 5,
    fontSize: 12,
    color: '#666',
  },
  attachments: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  attachmentText: {
    marginLeft: 5,
    fontSize: 12,
    color: '#666',
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: '#eee',
    paddingTop: 15,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    borderRadius: 8,
    flex: 0.48,
  },
  markButton: {
    backgroundColor: '#E8F5E9',
  },
  markButtonText: {
    marginLeft: 5,
    color: '#4CAF50',
    fontWeight: '500',
  },
  commentButton: {
    backgroundColor: '#E3F2FD',
  },
  commentButtonText: {
    marginLeft: 5,
    color: '#4A90E2',
    fontWeight: '500',
  },
});

export default AssignmentCard;