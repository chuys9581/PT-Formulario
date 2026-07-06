import React from 'react';
import { View, Text, StyleSheet, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Controller } from 'react-hook-form';
import { useOfferFormViewModel } from '../../viewmodels/useOfferFormViewModel';
import { OffersApi } from '../../../data/api/OffersApi';
import { CustomInput } from '../components/CustomInput';
import { CustomDatePicker } from '../components/CustomDatePicker';
import { CustomImagePicker } from '../components/CustomImagePicker';
import { CustomButton } from '../components/CustomButton';
import { OfferTicketPreview } from '../components/OfferTicketPreview';
import { useThemeColors } from '../../../core/theme/colors';
import { Picker } from '@react-native-picker/picker';
import { List, Sun, Moon } from 'lucide-react-native';
import { router } from 'expo-router';
import { TouchableOpacity } from 'react-native';
import { useCustomTheme } from '../../../core/theme/ThemeContext';

export const FormScreen: React.FC = () => {
  const { form, isLoading, onSubmit, computed, formatters } = useOfferFormViewModel(OffersApi);
  const { control, watch, formState: { isValid } } = form;
  const Colors = useThemeColors();
  const { isDark, toggleTheme } = useCustomTheme();

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: Colors.background }]}>
      <KeyboardAvoidingView 
        style={styles.container} 
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
          
          <View style={styles.header}>
            <View>
              <Text style={[styles.subtitle, { color: Colors.textSecondary }]}>Nueva oferta</Text>
              <Text style={[styles.title, { color: Colors.text }]}>Crea tu promoción</Text>
            </View>
            <View style={styles.headerActions}>
              <TouchableOpacity onPress={toggleTheme} style={styles.themeToggleBtn}>
                {isDark ? <Sun color={Colors.text} size={22} /> : <Moon color={Colors.text} size={22} />}
              </TouchableOpacity>
              <TouchableOpacity onPress={() => router.push('/offers')} style={styles.viewOffersBtn}>
                <List color={Colors.primary} size={20} />
                <Text style={[styles.viewOffersText, { color: Colors.primary }]}>Ver ofertas</Text>
              </TouchableOpacity>
            </View>
          </View>

          <OfferTicketPreview
            offerName={computed.offerName}
            dateRangeStr={computed.dateRangeStr}
            finalPrice={computed.finalPrice}
            originalPriceStr={computed.originalPriceStr}
            savings={computed.savings}
          />

          <View style={styles.formCard}>
            
            <Controller
              control={control}
              name="name"
              render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => (
                <CustomInput
                  label="Nombre de la oferta"
                  placeholder="Promo verano"
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  error={error?.message}
                />
              )}
            />

            <Controller
              control={control}
              name="description"
              render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => (
                <CustomInput
                  label="Descripción"
                  placeholder="Describe los detalles de la oferta"
                  multiline
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  error={error?.message}
                />
              )}
            />

            <Controller
              control={control}
              name="price"
              render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => (
                <CustomInput
                  label="Precio original"
                  placeholder="0.00"
                  keyboardType="numeric"
                  leftIcon={<Text style={{ color: Colors.textSecondary, fontSize: 16 }}>$</Text>}
                  onBlur={() => formatters.handleBlurCurrency(value, onChange, onBlur)}
                  onChangeText={(text) => onChange(formatters.parseCurrencyInput(text))}
                  value={formatters.formatCurrencyInput(value)}
                  error={error?.message}
                />
              )}
            />

            <View style={styles.pickerContainer}>
              <Text style={[styles.pickerLabel, { color: Colors.textSecondary }]}>Tipo de oferta</Text>
              <View style={[styles.pickerWrapper, { backgroundColor: Colors.inputBackground, borderColor: Colors.border }]}>
                <Controller
                  control={control}
                  name="offerType"
                  render={({ field: { onChange, value } }) => (
                    <Picker
                      selectedValue={value}
                      onValueChange={onChange}
                      style={[styles.picker, { color: Colors.text }]}
                      itemStyle={{ color: Colors.text }}
                      dropdownIconColor={Colors.textSecondary}
                    >
                      <Picker.Item label="Descuento en dinero" value="MONEY_DISCOUNT" />
                      <Picker.Item label="Descuento en porcentaje" value="PERCENTAGE_DISCOUNT" />
                    </Picker>
                  )}
                />
              </View>
            </View>

            {computed.offerType === 'MONEY_DISCOUNT' && (
              <Controller
                control={control}
                name="discountAmount"
                render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => (
                  <CustomInput
                    label="Cantidad a descontar ($)"
                    placeholder="0.00"
                    keyboardType="numeric"
                    leftIcon={<Text style={{ color: Colors.textSecondary, fontSize: 16 }}>$</Text>}
                    onBlur={() => formatters.handleBlurCurrency(value, onChange, onBlur)}
                    onChangeText={(text) => onChange(formatters.parseCurrencyInput(text))}
                    value={formatters.formatCurrencyInput(value)}
                    error={error?.message}
                  />
                )}
              />
            )}

            {computed.offerType === 'PERCENTAGE_DISCOUNT' && (
              <Controller
                control={control}
                name="discountPercentage"
                render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => (
                  <CustomInput
                    label="Porcentaje de descuento (%)"
                    placeholder="10.00"
                    keyboardType="numeric"
                    onBlur={() => formatters.handleBlurCurrency(value, onChange, onBlur)}
                    onChangeText={(text) => onChange(formatters.parseCurrencyInput(text))}
                    value={formatters.formatCurrencyInput(value)}
                    error={error?.message}
                  />
                )}
              />
            )}

            <View style={styles.row}>
              <View style={styles.flex1}>
                <Controller
                  control={control}
                  name="startDate"
                  render={({ field: { onChange, value }, fieldState: { error } }) => (
                    <CustomDatePicker
                      label="Inicio"
                      value={value}
                      onChange={onChange}
                      error={error?.message}
                    />
                  )}
                />
              </View>
              <View style={styles.space} />
              <View style={styles.flex1}>
                <Controller
                  control={control}
                  name="endDate"
                  render={({ field: { onChange, value }, fieldState: { error } }) => (
                    <CustomDatePicker
                      label="Fin"
                      value={value}
                      onChange={onChange}
                      error={error?.message}
                      minimumDate={watch('startDate')}
                    />
                  )}
                />
              </View>
            </View>

            <Controller
              control={control}
              name="media"
              render={({ field: { onChange, value }, fieldState: { error } }) => (
                <CustomImagePicker
                  label="Multimedia"
                  value={value}
                  onChange={onChange}
                  error={error?.message}
                />
              )}
            />

            <CustomButton
              title="Crear oferta"
              onPress={onSubmit}
              loading={isLoading}
              disabled={isLoading || !isValid}
            />

          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 24,
  },
  header: {
    marginBottom: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerActions: {
    flexDirection: 'column',
    alignItems: 'flex-end',
    gap: 8,
  },
  themeToggleBtn: {
    padding: 4,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  viewOffersBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(0,122,255,0.1)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
  },
  viewOffersText: {
    fontSize: 14,
    fontWeight: '600',
  },
  subtitle: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 4,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
  },
  formCard: {
  },
  pickerContainer: {
    marginBottom: 20,
  },
  pickerLabel: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 8,
  },
  pickerWrapper: {
    borderWidth: 1,
    borderRadius: 8,
    justifyContent: 'center',
    overflow: 'hidden',
    height: Platform.OS === 'ios' ? 100 : undefined,
  },
  picker: {
    ...(Platform.OS === 'android' ? { height: 50 } : {}),
  },
  row: {
    flexDirection: 'row',
  },
  flex1: {
    flex: 1,
  },
  space: {
    width: 16,
  },
});
