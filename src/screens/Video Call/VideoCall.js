import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import images from '../../index';
import { VectorIcon } from '../../components';
import { Colors } from '../../utils';
// import { Ionicons } from '@expo/vector-icons';

export default function VideoCall() {
  return (
    <View style={styles.container}>
      {/* Main Video Section */}
      <Image
        source={images.videocall}
        style={styles.mainVideo}
      />

      {/* User's Small Floating Video */}
      <Image
        source={images.user_2}
        style={styles.floatingVideo}
      />

      {/* Doctor's Info */}
      <View style={styles.infoContainer}>
        <Text style={styles.doctorName}>dr. Rutvik</Text>
        <Text style={styles.specialization}>Endocrinologists</Text>
      </View>

      {/* Call Timer */}
      <Text style={styles.timer}>06:11</Text>

      {/* Bottom Control Bar */}
      <View style={styles.controlBar}>
        <TouchableOpacity>
          {/* <Ionicons name="camera-reverse-outline" size={30} color="white" /> */}
          <VectorIcon icon="Ionicons" color={Colors.white_text_color} name="camera-reverse-outline" size={24} />
        </TouchableOpacity>
        <TouchableOpacity>
          {/* <Ionicons name="mic-off-outline" size={30} color="white" /> */}
          <VectorIcon icon="Ionicons" color={Colors.white_text_color} name="mic-off-outline" size={24} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.endCallButton}>
          {/* <Ionicons name="call" size={30} color="white" /> */}
          <VectorIcon icon="Ionicons" color={Colors.white_text_color} name="call" size={24} />
        </TouchableOpacity>
        <TouchableOpacity>
          {/* <Ionicons name="chatbubble-outline" size={30} color="white" /> */}
          <VectorIcon icon="Ionicons" color={Colors.white_text_color} name="chatbubble-outline" size={24} />
        </TouchableOpacity>
        <TouchableOpacity>
          {/* <Ionicons name="videocam-outline" size={30} color="white" /> */}
          <VectorIcon icon="Ionicons" color={Colors.white_text_color} name="videocam-outline" size={24} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
  },
  mainVideo: {
    width: '100%',
    height: '90%',
    resizeMode: 'cover',
  },
  floatingVideo: {
    position: 'absolute',
    top: 40,
    right: 20,
    width: 100,
    height: 120,
    borderRadius: 10,
  },
  infoContainer: {
    position: 'absolute',
    bottom: 140,
    left: 20,
  },
  doctorName: {
    fontSize: 22,
    color: 'white',
    fontWeight: 'bold',
  },
  specialization: {
    fontSize: 16,
    color: 'lightgray',
  },
  timer: {
    position: 'absolute',
    top: 20,
    alignSelf: 'center',
    color: 'white',
    fontSize: 18,
  },
  controlBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 20,
    backgroundColor: '#1C1C1E',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    position: 'absolute',
    bottom: 0,
    width: '100%',
  },
  endCallButton: {
    backgroundColor: 'red',
    padding: 15,
    borderRadius: 50,
  },
});
