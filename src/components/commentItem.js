import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import moment from 'moment';

const CommentItem = ({ comment }) => {
  const formatTime = (timestamp) => {
    return moment(timestamp).fromNow();
  };

  return (
    <View style={styles.container}>
      <View style={styles.avatarContainer}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {comment.teacher.charAt(0)}
          </Text>
        </View>
      </View>
      
      <View style={styles.contentContainer}>
        <View style={styles.header}>
          <Text style={styles.teacherName}>{comment.teacher}</Text>
          <Text style={styles.timeStamp}>{formatTime(comment.timestamp)}</Text>
        </View>
        
        <Text style={styles.commentText}>{comment.comment}</Text>
        
        <View style={styles.assignmentRef}>
          <Icon name="book-outline" size={12} color="#666" />
          <Text style={styles.assignmentText}>
            Assignment: {comment.assignmentId}
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: 15,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  avatarContainer: {
    marginRight: 12,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#4A90E2',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  contentContainer: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  teacherName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
  },
  timeStamp: {
    fontSize: 11,
    color: '#999',
  },
  commentText: {
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
    marginBottom: 8,
  },
  assignmentRef: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  assignmentText: {
    fontSize: 11,
    color: '#666',
    marginLeft: 4,
  },
});

export default CommentItem;