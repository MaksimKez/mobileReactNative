import React, { memo, useState } from 'react';
import {
  Alert,
  Image,
  Modal,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';
import { AppText, Button } from '@/shared/components/ui';
import { pickReceiptFromGallery, takeReceiptPhoto } from '@/shared/services/receiptService';
import { useTheme } from '@/shared/hooks/useTheme';
import { useStrings } from '@/shared/hooks/useStrings';
import { borderRadius, spacing } from '@/shared/theme';

interface ReceiptPickerProps {
  receiptUri: string | null;
  onChange: (uri: string | null) => void;
}

export const ReceiptPicker = memo(function ReceiptPicker({
  receiptUri,
  onChange,
}: ReceiptPickerProps) {
  const { colors } = useTheme();
  const t = useStrings();
  const [previewOpen, setPreviewOpen] = useState(false);

  const handleTakePhoto = async () => {
    const uri = await takeReceiptPhoto();
    if (uri) {
      onChange(uri);
    } else {
      Alert.alert(t.receipt.permissionDenied);
    }
  };

  const handleGallery = async () => {
    const uri = await pickReceiptFromGallery();
    if (uri) {
      onChange(uri);
    } else {
      Alert.alert(t.receipt.permissionDenied);
    }
  };

  return (
    <View style={styles.wrap}>
      <AppText variant="label" style={{ marginBottom: spacing.sm }}>
        {t.receipt.title}
      </AppText>

      {receiptUri ? (
        <View>
          <Pressable onPress={() => setPreviewOpen(true)}>
            <Image source={{ uri: receiptUri }} style={styles.thumb} />
          </Pressable>
          <View style={styles.actions}>
            <Button title={t.receipt.view} variant="secondary" onPress={() => setPreviewOpen(true)} />
            <Button title={t.receipt.remove} variant="danger" onPress={() => onChange(null)} />
          </View>
        </View>
      ) : (
        <View style={styles.actions}>
          <Button title={t.receipt.takePhoto} onPress={handleTakePhoto} />
          <Button title={t.receipt.fromGallery} variant="secondary" onPress={handleGallery} />
        </View>
      )}

      <Modal visible={previewOpen} transparent animationType="fade">
        <Pressable style={styles.modalBackdrop} onPress={() => setPreviewOpen(false)}>
          {receiptUri ? (
            <Image source={{ uri: receiptUri }} style={styles.fullImage} resizeMode="contain" />
          ) : null}
        </Pressable>
      </Modal>
    </View>
  );
});

const styles = StyleSheet.create({
  wrap: { marginBottom: spacing.md },
  thumb: {
    width: '100%',
    height: 160,
    borderRadius: borderRadius.md,
    marginBottom: spacing.sm,
  },
  actions: { flexDirection: 'row', gap: spacing.sm, flexWrap: 'wrap' },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.9)',
    justifyContent: 'center',
    padding: spacing.md,
  },
  fullImage: { width: '100%', height: '80%' },
});
