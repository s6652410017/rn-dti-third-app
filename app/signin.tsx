import { Image } from 'expo-image';
import { Link } from 'expo-router';
import React from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
} from 'react-native';

export default function Signin() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image
        source={require('../assets/images/signin.png')}
        style={{ width: 150, height: 150, marginTop: 100, marginBottom: 50 }}
      />

      <Text style={styles.title}>Sign In</Text>

      <TextInput
        placeholder="username"
        style={styles.input}
      />

      <TextInput
        placeholder="password"
        secureTextEntry
        style={styles.input}
      />

      {/* ปุ่ม Sign in (สไตล์เดียวกับหน้าอื่น) */}
      <TouchableOpacity style={styles.signinButton}>
        <Text style={styles.signinText}>Sign In</Text>
      </TouchableOpacity>

      <Link href="/signup" asChild>
        <TouchableOpacity style={{ marginTop: 20 }}>
          <Text style={styles.linkText}>
            Don't have an account? Sign up
          </Text>
        </TouchableOpacity>
      </Link>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  title: {
    fontSize: 25,
    marginBottom: 10,
  },
  input: {
    height: 50,
    width: 200,
    borderWidth: 1,
    marginTop: 20,
    padding: 10,
    borderRadius: 10,
  },

  /* ปุ่ม Sign in แบบมีกรอบ */
  signinButton: {
    borderWidth: 1,
    borderColor: 'blue',
    paddingVertical: 18,
    paddingHorizontal: 50,
    borderRadius: 10,
    marginTop: 30,
  },
  signinText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'blue',
  },

  linkText: {
    color: 'blue',
    textDecorationLine: 'underline',
  },
});
