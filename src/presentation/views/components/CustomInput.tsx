import React from 'react';
import { View, TextInput, Text, StyleSheet, TextInputProps } from 'react-native';
import { useThemeColors } from '../../../core/theme/colors';

interface CustomInputProps extends TextInputProps {
  label: string;
  error?: string;
  leftIcon?: React.ReactNode;
}

export const CustomInput: React.FC<CustomInputProps> = ({ label, error, leftIcon, ...props }) => {
  const Colors = useThemeColors();

  return (
    <View style={styles.container}>
      <Text style={[styles.label, { color: Colors.textSecondary }]}>{label}</Text>
      <View style={[
        styles.inputContainer,
        { 
          backgroundColor: Colors.inputBackground,
          borderColor: Colors.border,
        },
        error ? { borderColor: Colors.error, backgroundColor: Colors.errorBackground } : null,
        props.multiline && styles.textAreaContainer
      ]}>
        {leftIcon && <View style={styles.iconContainer}>{leftIcon}</View>}
        <TextInput
          style={[
            styles.input,
            { color: Colors.text },
            props.multiline && styles.textArea
          ]}
          placeholderTextColor={Colors.textSecondary}
          {...props}
        />
      </View>
      {error && <Text style={[styles.errorText, { color: Colors.error }]}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 8,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 8,
    overflow: 'hidden',
  },
  iconContainer: {
    paddingLeft: 12,
  },
  input: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
  },
  textAreaContainer: {
    alignItems: 'flex-start',
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  errorText: {
    fontSize: 12,
    marginTop: 6,
    marginLeft: 4,
  },
});
