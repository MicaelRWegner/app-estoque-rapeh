import { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import Select from '../components/Select';
import { PRODUTOS, TIPOS_RAPE, QUANTIDADES, loadData, saveData } from '../storage/store';

export default function AdicionarScreen({ navigation }) {
  const [produto, setProduto] = useState(null);
  const [tipo, setTipo] = useState(null);
  const [quantidade, setQuantidade] = useState(null);

  const salvar = async () => {
    if (!produto || !quantidade || (produto === 'rape' && !tipo)) return;
    const data = await loadData();
    const q = Number(quantidade);

    if (produto === 'tubos') data.tubos += q;
    else if (produto === 'adesivos') data.adesivos += q;
    else data.rapes[tipo] = (data.rapes[tipo] || 0) + q;

    await saveData(data);
    navigation.goBack();
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 24, paddingBottom: 40 }}>
      <Text style={styles.title}>Adicionar</Text>

      <Select
        label="Produto"
        value={produto && (PRODUTOS.find(p => p.value === produto)?.label)}
        options={PRODUTOS}
        onChange={(v) => { setProduto(v); setTipo(null); }}
        placeholder="Selecione"
      />

      {produto === 'rape' && (
        <Select
          label="Tipo"
          value={tipo}
          options={TIPOS_RAPE}
          onChange={setTipo}
          placeholder="Selecione"
        />
      )}

      <Select
        label="Quantidade"
        value={quantidade}
        options={QUANTIDADES}
        onChange={setQuantidade}
        placeholder="Selecione"
      />

      <TouchableOpacity style={styles.btn} onPress={salvar}>
        <Text style={styles.btnText}>Adicionar</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: '#000' },
  title: { color: '#fff', fontSize: 28, textAlign: 'center', marginBottom: 24, marginTop: 8 },
  btn: { backgroundColor: '#fff', paddingVertical: 16, borderRadius: 14, marginTop: 12 },
  btnText: { textAlign: 'center', fontSize: 20, color: '#000' }
});
