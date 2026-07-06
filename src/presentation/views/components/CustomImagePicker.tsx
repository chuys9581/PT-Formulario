import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { useThemeColors } from '../../../core/theme/colors';
import { Image as ImageIcon, Camera, Upload } from 'lucide-react-native';

interface CustomImagePickerProps {
  label: string;
  value?: { uri: string; type: string };
  onChange: (file: { uri: string; type: string; name: string; mimeType: string }) => void;
  error?: string;
}

export const CustomImagePicker: React.FC<CustomImagePickerProps> = ({
  label,
  value,
  onChange,
  error,
}) => {
  const Colors = useThemeColors();

  const handlePickMedia = async (useCamera: boolean) => {
    try {
      const permissionResult = useCamera 
        ? await ImagePicker.requestCameraPermissionsAsync()
        : await ImagePicker.requestMediaLibraryPermissionsAsync();
        
      if (permissionResult.granted === false) {
        Alert.alert('Permiso denegado', 'Se requieren permisos para continuar.');
        return;
      }

      const options: ImagePicker.ImagePickerOptions = {
        mediaTypes: ['images', 'videos'],
        allowsEditing: true,
        quality: 0.8,
      };

      const result = useCamera
        ? await ImagePicker.launchCameraAsync(options)
        : await ImagePicker.launchImageLibraryAsync(options);

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const asset = result.assets[0];
        const uriParts = asset.uri.split('.');
        const fileType = uriParts[uriParts.length - 1];
        
        onChange({
          uri: asset.uri,
          type: asset.type === 'video' ? 'video' : 'image',
          name: `media_${Date.now()}.${fileType}`,
          mimeType: `${asset.type}/${fileType}`,
        });
      }
    } catch (e) {
      console.log('Error selecting media', e);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={[styles.label, { color: Colors.textSecondary }]}>{label}</Text>
      
      <View style={styles.buttonsContainer}>
        <TouchableOpacity style={[styles.button, { backgroundColor: Colors.inputBackground, borderColor: Colors.border }]} onPress={() => handlePickMedia(false)}>
          <ImageIcon color={Colors.text} size={18} style={styles.btnIcon} />
          <Text style={[styles.buttonText, { color: Colors.text }]}>Galería</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.button, { backgroundColor: Colors.inputBackground, borderColor: Colors.border }]} onPress={() => handlePickMedia(true)}>
          <Camera color={Colors.text} size={18} style={styles.btnIcon} />
          <Text style={[styles.buttonText, { color: Colors.text }]}>Cámara</Text>
        </TouchableOpacity>
      </View>

      {value && value.uri ? (
        <View style={[styles.previewContainer, { borderColor: Colors.border }]}>
          {value.type === 'video' ? (
            <View style={styles.videoPreview}>
              <Text style={styles.videoText}>Video Seleccionado</Text>
            </View>
          ) : (
            <Image source={{ uri: value.uri }} style={styles.imagePreview} />
          )}
        </View>
      ) : (
        <View style={[
          styles.placeholder, 
          { backgroundColor: Colors.inputBackground, borderColor: Colors.border },
          error ? { borderColor: Colors.error, backgroundColor: Colors.errorBackground } : null
        ]}>
          <Upload color={Colors.textSecondary} size={24} style={styles.uploadIcon} />
          <Text style={[styles.placeholderText, { color: Colors.textSecondary }]}>Ningún archivo seleccionado</Text>
        </View>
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
  buttonsContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  button: {
    flex: 1,
    borderWidth: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  btnIcon: {
    marginRight: 8,
  },
  buttonText: {
    fontWeight: '500',
    fontSize: 15,
  },
  placeholder: {
    height: 120,
    borderRadius: 8,
    borderWidth: 1,
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
  },
  uploadIcon: {
    marginBottom: 8,
  },
  placeholderText: {
    fontSize: 14,
  },
  previewContainer: {
    height: 200,
    borderRadius: 8,
    overflow: 'hidden',
    borderWidth: 1,
  },
  imagePreview: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  videoPreview: {
    width: '100%',
    height: '100%',
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  videoText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  errorText: {
    fontSize: 12,
    marginTop: 6,
    marginLeft: 4,
  },
});
