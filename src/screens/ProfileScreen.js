import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.headerBg} />

      <View style={styles.profileCard}>
        <Image 
          source={{ uri: "https://i.pravatar.cc/300" }} 
          style={styles.avatar}
        />

        <Text style={styles.name}>Vira Nurul Hayati</Text>
        <Text style={styles.email}>virahayati@gmail.com</Text>

        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Edit Profile</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Account</Text>

        <TouchableOpacity style={styles.item}>
          <Text style={styles.itemText}>Order History</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.item}>
          <Text style={styles.itemText}>Address Book</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.item}>
          <Text style={styles.itemText}>Help & Support</Text>
        </TouchableOpacity>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  
  headerBg: {
    height: 180,
    backgroundColor: '#ff4fa1',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },

  profileCard: {
    marginTop: -90,
    alignSelf: 'center',
    alignItems: 'center'
  },

  avatar: {
    width: 110,
    height: 110,
    borderRadius: 55,
    borderWidth: 4,
    borderColor: '#fff'
  },

  name: { fontSize: 24, fontWeight: 'bold', marginTop: 12 },
  email: { fontSize: 14, color: '#666', marginBottom: 14 },

  button: {
    backgroundColor: '#ff4fa1',
    paddingVertical: 10,
    paddingHorizontal: 30,
    borderRadius: 20,
    elevation: 3
  },

  buttonText: { color: 'white', fontWeight: 'bold' },

  section: { marginTop: 40, paddingHorizontal: 20 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 10 },

  item: {
    backgroundColor: '#fff',
    paddingVertical: 15,
    paddingHorizontal: 15,
    borderRadius: 18,
    marginBottom: 10,
    elevation: 2
  },

  itemText: { fontSize: 16 }
});
