import React, { ReactNode } from 'react';
import {
  KeyboardAvoidingView,
  ScrollView,
  TouchableWithoutFeedback,
  Keyboard,
  Platform,
  StyleSheet,
} from 'react-native';

interface KeyboardWrapperProps {
  children: ReactNode;
}

export default function KeyboardWrapper({ children }: KeyboardWrapperProps) {
  return (
    // 1. Applies padding/height based strictly on platform engine OS
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 60 : 0} // Accounts for typical headers natively
    >
      {/* 2. Listens for taps purely on the background to drop the keyboard cleanly */}
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        
        {/* 3. Wraps your core app in a ScrollView to allow deep text-inputs to gracefully slide into view manually or automatically */}
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled" // Critical to allow button presses to fire immediately instead of needing 2 taps
          bounces={false}
          showsVerticalScrollIndicator={false}
        >
          {children}
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1, // Ensures that if there aren't many elements, they don't squish to the top
  },
});
