import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useThemeColors } from '../../../core/theme/colors';
import { Calendar } from 'lucide-react-native';
import { useCustomTheme } from '../../../core/theme/ThemeContext';

interface CustomDatePickerProps {
  label: string;
  value: Date;
  onChange: (date: Date) => void;
  error?: string;
  minimumDate?: Date;
}

export const CustomDatePicker: React.FC<CustomDatePickerProps> = ({
  label,
  value,
  onChange,
  error,
  minimumDate,
}) => {
  const [show, setShow] = useState(false);
  const Colors = useThemeColors();
  const { isDark } = useCustomTheme();

  const onChangeDate = (event: any, selectedDate?: Date) => {
    setShow(Platform.OS === 'ios');
    if (selectedDate) {
      onChange(selectedDate);
    }
  };

  const formatDate = (d: Date) => {
    return `${d.getDate().toString().padStart(2, '0')}/${(d.getMonth()+1).toString().padStart(2, '0')}/${d.getFullYear()}`;
  };

  return (
    <View style={styles.container}>
      <Text style={[styles.label, { color: Colors.textSecondary }]}>{label}</Text>
      
      {Platform.OS === 'ios' ? (
        <View style={[styles.pickerContainer, { backgroundColor: Colors.inputBackground, borderColor: Colors.border }, error ? {borderColor: Colors.error, backgroundColor: Colors.errorBackground} : null]}>
          <DateTimePicker
            value={value}
            mode="date"
            display="default"
            onValueChange={onChangeDate}
            minimumDate={minimumDate}
            style={styles.iosPicker}
            textColor={Colors.text}
            themeVariant={isDark ? 'dark' : 'light'}
          />
        </View>
      ) : (
        <TouchableOpacity
          style={[styles.input, { backgroundColor: Colors.inputBackground, borderColor: Colors.border }, error ? {borderColor: Colors.error, backgroundColor: Colors.errorBackground} : null]}
          onPress={() => setShow(true)}
        >
          <Text style={[styles.inputText, { color: Colors.text }]}>{formatDate(value)}</Text>
          <Calendar color={Colors.textSecondary} size={20} />
        </TouchableOpacity>
      )}

      {Platform.OS === 'android' && show && (
        <DateTimePicker
          value={value}
          mode="date"
          display="default"
          onValueChange={onChangeDate}
          minimumDate={minimumDate}
        />
      )}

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
  pickerContainer: {
    borderRadius: 8,
    borderWidth: 1,
    padding: 4,
  },
  iosPicker: {
    height: 44,
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  inputText: {
    fontSize: 16,
  },
  errorText: {
    fontSize: 12,
    marginTop: 6,
    marginLeft: 4,
  },
});
