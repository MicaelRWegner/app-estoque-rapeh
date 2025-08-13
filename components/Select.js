import { useState } from 'react';
import { Modal, View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';

export default function Select({ label, value, options = [], onChange, placeholder = '' }) {
  const [open, setOpen] = useState(false);

  const close = () => setOpen(false);
  const choose = (v) => { onChange?.(v); close(); };

  return (
    <View style={{ marginBottom: 28 }}>
      {!!label && <Text style={styles.label}>{label}</Text>}

      <TouchableOpacity style={styles.box} onPress={() => setOpen(true)}>
        <Text style={[styles.boxText, !value && styles.placeholder]}>
          {value || placeholder}
        </Text>
        <Text style={styles.caret}>▾</Text>
      </TouchableOpacity>

      <View style={styles.line} />

      <Modal visible={open} transparent animationType="fade" onRequestClose={close}>
        <TouchableOpacity style={styles.backdrop} activeOpacity={1} onPress={close}>
          <View style={styles.sheet}>
            <Text style={styles.sheetTitle}>{label}</Text>
            <ScrollView style={{ maxHeight: 320 }}>
              {options.map((opt) => {
                const key = typeof opt === 'string' ? opt : opt.value;
                const text = typeof opt === 'string' ? opt : opt.label;
                return (
                  <TouchableOpacity key={key} style={styles.opt} onPress={() => choose(key)}>
                    <Text style={styles.optText}>{text}</Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
            <TouchableOpacity style={styles.cancel} onPress={close}>
              <Text style={styles.cancelText}>Cancelar</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  label: { color: '#fff', fontSize: 20, marginBottom: 10 },
  box: {
    borderColor: '#fff', borderWidth: 1, borderRadius: 10,
    paddingVertical: 16, paddingHorizontal: 16, flexDirection: 'row',
    alignItems: 'center', justifyContent: 'space-between'
  },
  boxText: { color: '#fff', fontSize: 18 },
  placeholder: { color: '#888' },
  caret: { color: '#ddd', fontSize: 18, marginLeft: 12 },
  line: { height: 1, backgroundColor: '#333', marginTop: 16 },
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'flex-end' },
  sheet: { backgroundColor: '#111', padding: 16, borderTopLeftRadius: 16, borderTopRightRadius: 16 },
  sheetTitle: { color: '#fff', fontSize: 18, marginBottom: 10, textAlign: 'center' },
  opt: { paddingVertical: 14, paddingHorizontal: 10, borderBottomColor: '#222', borderBottomWidth: 1 },
  optText: { color: '#fff', fontSize: 16 },
  cancel: { marginTop: 10, backgroundColor: '#222', paddingVertical: 12, borderRadius: 10 },
  cancelText: { color: '#fff', fontSize: 16, textAlign: 'center' }
});
