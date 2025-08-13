import { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { loadData } from '../storage/store';

export default function HomeScreen({ navigation }) {
  const [data, setData] = useState(null);

  useEffect(() => {
    const unsub = navigation.addListener('focus', async () => {
      setData(await loadData());
    });
    return unsub;
  }, [navigation]);

  if (!data) return null;

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 24 }}>
      <Text style={styles.title}>Home</Text>

      <Text style={styles.section}>Tubos</Text>
      <Row label="Unidades" value={data.tubos} />
      <Separator />

      <Text style={styles.section}>Adesivos</Text>
      <Row label="Unidades" value={data.adesivos} />
      <Separator />

      <Text style={styles.section}>Rapés</Text>
      {Object.entries(data.rapes).map(([nome, qtd]) => (
        <Row key={nome} label={nome} value={qtd} />
      ))}

      <View style={styles.footer}>
        <Btn onPress={() => navigation.navigate('Adicionar')} text="Adicionar" />
        <Btn onPress={() => navigation.navigate('Remover')} text="Remover" />
      </View>
    </ScrollView>
  );
}

function Row({ label, value }) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{String(value)}</Text>
    </View>
  );
}

const Separator = () => <View style={styles.sep} />;

function Btn({ text, onPress }) {
  return (
    <TouchableOpacity style={styles.btn} onPress={onPress}>
      <Text style={styles.btnText}>{text}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: '#000' },
  title: { color: '#fff', fontSize: 28, textAlign: 'center', marginBottom: 16 },
  section: { color: '#fff', fontSize: 22, marginTop: 24, marginBottom: 8, textAlign: 'left' },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 10 },
  label: { color: '#fff', fontSize: 18 },
  value: { color: '#fff', fontSize: 18 },
  sep: { height: 1, backgroundColor: '#333', marginVertical: 16 },
  footer: { flexDirection: 'row', gap: 16, marginTop: 32, marginBottom: 48, justifyContent: 'space-between' },
  btn: { flex: 1, backgroundColor: '#fff', paddingVertical: 16, borderRadius: 14 },
  btnText: { textAlign: 'center', fontSize: 18, color: '#000' }
});
