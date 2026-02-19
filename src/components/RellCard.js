import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

const { width } = Dimensions.get('window');

const ReelCard = ({ reel, onPress, variant = 'grid' }) => {
  if (variant === 'horizontal') {
    return (
      <TouchableOpacity style={styles.horizontalCard} onPress={onPress}>
        <View style={styles.horizontalThumbnail}>
          <Icon name="play-circle" size={40} color="#fff" />
          <View style={styles.horizontalDuration}>
            <Icon name="time-outline" size={10} color="#fff" />
            <Text style={styles.horizontalDurationText}>{reel.duration}s</Text>
          </View>
        </View>
        <View style={styles.horizontalInfo}>
          <Text style={styles.horizontalTitle} numberOfLines={2}>{reel.title}</Text>
          <Text style={styles.horizontalSubject}>{reel.subject}</Text>
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity style={styles.gridCard} onPress={onPress}>
      <View style={styles.thumbnail}>
        <Icon name="play-circle" size={50} color="#fff" style={styles.playIcon} />
        <View style={styles.durationBadge}>
          <Icon name="time-outline" size={12} color="#fff" />
          <Text style={styles.durationText}>{reel.duration}s</Text>
        </View>
      </View>
      <View style={styles.reelInfo}>
        <Text style={styles.reelTitle}>{reel.title}</Text>
        <Text style={styles.reelSubject}>{reel.subject} • {reel.teacher}</Text>
        <View style={styles.reelStats}>
          <Icon name="eye-outline" size={14} color="#666" />
          <Text style={styles.viewCount}>{reel.views} views</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  // Grid Card Styles (for ReelsScreen)
  gridCard: {
    width: (width - 30) / 2,
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 10,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  thumbnail: {
    height: 120,
    backgroundColor: '#4A90E2',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  playIcon: {
    opacity: 0.8,
  },
  durationBadge: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    backgroundColor: 'rgba(0,0,0,0.6)',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 12,
  },
  durationText: {
    color: '#fff',
    fontSize: 10,
    marginLeft: 2,
  },
  reelInfo: {
    padding: 10,
  },
  reelTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  reelSubject: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  reelStats: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  viewCount: {
    fontSize: 11,
    color: '#666',
    marginLeft: 4,
  },

  // Horizontal Card Styles (for HomeScreen)
  horizontalCard: {
    width: 150,
    marginRight: 10,
    backgroundColor: '#fff',
    borderRadius: 10,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  horizontalThumbnail: {
    height: 100,
    backgroundColor: '#4A90E2',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  horizontalDuration: {
    position: 'absolute',
    bottom: 5,
    right: 5,
    backgroundColor: 'rgba(0,0,0,0.6)',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 4,
    paddingVertical: 2,
    borderRadius: 10,
  },
  horizontalDurationText: {
    color: '#fff',
    fontSize: 8,
    marginLeft: 2,
  },
  horizontalInfo: {
    padding: 8,
  },
  horizontalTitle: {
    fontSize: 12,
    fontWeight: '500',
    color: '#333',
    marginBottom: 2,
  },
  horizontalSubject: {
    fontSize: 10,
    color: '#666',
  },
});

export default ReelCard;