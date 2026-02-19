import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import moment from 'moment';

const CommentItem = ({ comment, onReply }) => {
  const [showReplies, setShowReplies] = useState(false);
  const [liked, setLiked] = useState(false);

  const formatTime = (timestamp) => {
    return moment(timestamp).fromNow();
  };

  // Mock replies - in real app, these would come from the backend
  const mockReplies = comment.id === '1' ? [
    {
      id: 'r1',
      teacher: 'You',
      comment: 'Thank you Mr. Johnson! I will check question 5 again.',
      timestamp: '2026-02-17T11:30:00',
    }
  ] : [];

  return (
    <View style={styles.container}>
      <View style={styles.mainComment}>
        <View style={styles.avatarContainer}>
          <View style={[styles.avatar, 
            comment.teacher === 'You' && styles.yourAvatar
          ]}>
            <Text style={styles.avatarText}>
              {comment.teacher.charAt(0)}
            </Text>
          </View>
        </View>
        
        <View style={styles.contentContainer}>
          <View style={styles.header}>
            <View style={styles.nameContainer}>
              <Text style={styles.teacherName}>{comment.teacher}</Text>
              {comment.teacher === 'You' && (
                <View style={styles.youBadge}>
                  <Text style={styles.youBadgeText}>You</Text>
                </View>
              )}
            </View>
            <Text style={styles.timeStamp}>{formatTime(comment.timestamp)}</Text>
          </View>
          
          <Text style={styles.commentText}>{comment.comment}</Text>
          
          <View style={styles.assignmentRef}>
            <Icon name="book-outline" size={12} color="#666" />
            <Text style={styles.assignmentText}>
              Assignment: {comment.assignmentId}
            </Text>
          </View>

          <View style={styles.actionBar}>
            <TouchableOpacity 
              style={styles.actionButton}
              onPress={() => setLiked(!liked)}
            >
              <Icon 
                name={liked ? 'heart' : 'heart-outline'} 
                size={18} 
                color={liked ? '#FF4444' : '#666'} 
              />
              <Text style={styles.actionText}>{liked ? 'Liked' : 'Like'}</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.actionButton}
              onPress={() => onReply && onReply(comment)}
            >
              <Icon name="chatbubble-outline" size={18} color="#666" />
              <Text style={styles.actionText}>Reply</Text>
            </TouchableOpacity>
          </View>

          {mockReplies.length > 0 && (
            <TouchableOpacity 
              style={styles.showRepliesButton}
              onPress={() => setShowReplies(!showReplies)}
            >
              <Icon 
                name={showReplies ? 'chevron-up' : 'chevron-down'} 
                size={16} 
                color="#4A90E2" 
              />
              <Text style={styles.showRepliesText}>
                {showReplies ? 'Hide' : 'Show'} {mockReplies.length} {mockReplies.length === 1 ? 'reply' : 'replies'}
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      {showReplies && mockReplies.map(reply => (
        <View key={reply.id} style={styles.replyContainer}>
          <View style={styles.replyLine} />
          <View style={styles.replyContent}>
            <View style={styles.avatarContainer}>
              <View style={[styles.replyAvatar, styles.yourAvatar]}>
                <Text style={styles.avatarText}>{reply.teacher.charAt(0)}</Text>
              </View>
            </View>
            <View style={styles.replyTextContainer}>
              <View style={styles.header}>
                <Text style={styles.replyTeacherName}>{reply.teacher}</Text>
                <Text style={styles.timeStamp}>{formatTime(reply.timestamp)}</Text>
              </View>
              <Text style={styles.replyCommentText}>{reply.comment}</Text>
            </View>
          </View>
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    marginBottom: 1,
  },
  mainComment: {
    flexDirection: 'row',
    padding: 15,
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
  yourAvatar: {
    backgroundColor: '#4CAF50',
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
  nameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  teacherName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
  },
  youBadge: {
    backgroundColor: '#E8F5E9',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 10,
    marginLeft: 8,
  },
  youBadgeText: {
    fontSize: 10,
    color: '#4CAF50',
    fontWeight: '500',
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
    marginBottom: 10,
  },
  assignmentText: {
    fontSize: 11,
    color: '#666',
    marginLeft: 4,
  },
  actionBar: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    paddingTop: 10,
    marginTop: 5,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 20,
  },
  actionText: {
    fontSize: 13,
    color: '#666',
    marginLeft: 5,
  },
  showRepliesButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    paddingVertical: 5,
  },
  showRepliesText: {
    fontSize: 13,
    color: '#4A90E2',
    marginLeft: 5,
    fontWeight: '500',
  },
  replyContainer: {
    flexDirection: 'row',
    paddingLeft: 55,
    paddingRight: 15,
    paddingBottom: 15,
  },
  replyLine: {
    width: 2,
    backgroundColor: '#e0e0e0',
    marginRight: 15,
  },
  replyContent: {
    flex: 1,
    flexDirection: 'row',
  },
  replyAvatar: {
    width: 30,
    height: 30,
    borderRadius: 15,
  },
  replyTextContainer: {
    flex: 1,
    marginLeft: 10,
  },
  replyTeacherName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  replyCommentText: {
    fontSize: 13,
    color: '#333',
    lineHeight: 18,
    marginTop: 2,
  },
});

export default CommentItem;