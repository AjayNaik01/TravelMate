import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Keyboard, Alert } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import KeyboardWrapper from '@/components/common/KeyboardWrapper';
import { IconSymbol } from '@/components/ui/icon-symbol';
import useBackHandler from '@/hooks/use-back-handler';
import { router } from 'expo-router';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    Keyboard.dismiss();
    // Placeholder login action
  };

  /**
   * Requirement 3: Block back navigation when a form has unsaved changes.
   */
  useBackHandler(() => {
    if (email.length > 0 || password.length > 0) {
      Alert.alert(
        "Discard Changes?", 
        "You have text in your fields. Are you sure you want to go back?", 
        [
          { text: "Cancel", onPress: () => null, style: "cancel" },
          { text: "Discard", onPress: () => router.back() }
        ]
      );
      return true; // We consume the event to block the default back action
    }
    return false; // Let it proceed if fields are empty
  });

  return (
    <KeyboardWrapper>
      <StatusBar style="dark" />
      <View style={styles.container}>
        {/* Branding Container */}
        <View style={styles.headerContainer}>
          <IconSymbol name="airplane" size={60} color="#0ea5e9" />
          <Text style={styles.title}>Welcome Back</Text>
          <Text style={styles.subtitle}>Sign in to start planning your next epic trip with TravelMate.</Text>
        </View>

        {/* Input Form Box */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Email Address</Text>
          <TextInput
            style={styles.input}
            placeholder="name@example.com"
            placeholderTextColor="#94a3b8"
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
            returnKeyType="next" // Suggests advancing
            value={email}
            onChangeText={setEmail}
          />

          <Text style={styles.label}>Password</Text>
          <TextInput
            style={styles.input}
            placeholder="Secure password"
            placeholderTextColor="#94a3b8"
            secureTextEntry // Hides text natively
            autoComplete="password"
            returnKeyType="done"
            value={password}
            onChangeText={setPassword}
          />

          <TouchableOpacity style={styles.loginButton} onPress={handleLogin} activeOpacity={0.8}>
            <Text style={styles.loginButtonText}>Sign In</Text>
          </TouchableOpacity>
        </View>
        
        {/* Spacer trick inside KeyboardWrapper to simulate pushing everything upward */}
        <View style={styles.spacer} />
      </View>
    </KeyboardWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 30,
    backgroundColor: '#ffffff',
  },
  headerContainer: {
    marginTop: 100,
    marginBottom: 50,
  },
  title: {
    fontSize: 34,
    fontWeight: '900',
    color: '#0f172a',
    marginTop: 20,
    marginBottom: 10,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 16,
    color: '#64748b',
    lineHeight: 24,
  },
  inputContainer: {
    width: '100%',
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#334155', // slate-700
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  input: {
    width: '100%',
    height: 56,
    backgroundColor: '#f8fafc',
    borderRadius: 12,
    paddingHorizontal: 20,
    fontSize: 16,
    color: '#0f172a',
    marginBottom: 24, // Space between inputs
    borderWidth: 1,
    borderColor: '#e2e8f0', // slate-200
  },
  loginButton: {
    width: '100%',
    height: 56,
    backgroundColor: '#0ea5e9',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
    shadowColor: '#0ea5e9',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
  },
  loginButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
    letterSpacing: 0.5,
  },
  spacer: {
    flex: 1, // Will consume blank space at bottom, forcing inputs to scroll up seamlessly under avoiding views
  },
});
