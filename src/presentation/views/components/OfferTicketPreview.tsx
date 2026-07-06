import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useThemeColors } from '../../../core/theme/colors';
import { Tag } from 'lucide-react-native';

interface OfferTicketPreviewProps {
  offerName: string;
  dateRangeStr: string;
  finalPrice: string;
  originalPriceStr: string;
  savings: string;
}

export const OfferTicketPreview: React.FC<OfferTicketPreviewProps> = ({
  offerName,
  dateRangeStr,
  finalPrice,
  originalPriceStr,
  savings,
}) => {
  const Colors = useThemeColors();

  return (
    <View style={[styles.ticket, { backgroundColor: Colors.ticketBackground }]}>
      <View style={[styles.notch, styles.notchLeft, { backgroundColor: Colors.background }]} />
      <View style={[styles.notch, styles.notchRight, { backgroundColor: Colors.background }]} />

      <View style={styles.ticketTop}>
        <View>
          <Text style={[styles.ticketName, { color: Colors.ticketText }]}>{offerName}</Text>
          <Text style={[styles.ticketDate, { color: Colors.ticketText }]}>{dateRangeStr}</Text>
        </View>
        <View style={styles.ticketPriceContainer}>
          <Text style={[styles.ticketFinalPrice, { color: Colors.ticketText }]}>${finalPrice}</Text>
          <Text style={[styles.ticketOriginalPrice, { color: Colors.ticketText }]}>${originalPriceStr}</Text>
        </View>
      </View>
      <View style={[styles.ticketDivider, { borderColor: Colors.ticketDivider }]} />
      <View style={styles.ticketBottom}>
        <Tag color={Colors.success} size={14} style={styles.tagIcon} />
        <Text style={[styles.ticketSavings, { color: Colors.success }]}>Ahorra ${savings}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  ticket: {
    borderRadius: 12,
    padding: 20,
    marginBottom: 24,
    position: 'relative',
    overflow: 'hidden',
  },
  notch: {
    position: 'absolute',
    width: 20,
    height: 20,
    borderRadius: 10,
    top: '50%',
    marginTop: -10,
  },
  notchLeft: {
    left: -10,
  },
  notchRight: {
    right: -10,
  },
  ticketTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  ticketName: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 4,
  },
  ticketDate: {
    fontSize: 13,
    opacity: 0.8,
  },
  ticketPriceContainer: {
    alignItems: 'flex-end',
  },
  ticketFinalPrice: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  ticketOriginalPrice: {
    fontSize: 12,
    textDecorationLine: 'line-through',
    opacity: 0.7,
    marginTop: 2,
  },
  ticketDivider: {
    height: 1,
    borderStyle: 'dashed',
    borderWidth: 1,
    marginHorizontal: -20,
    marginBottom: 16,
  },
  ticketBottom: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  tagIcon: {
    marginRight: 6,
  },
  ticketSavings: {
    fontSize: 13,
    fontWeight: '500',
  },
});
