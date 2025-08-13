import { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { PRODUTOS, TIPOS_RAPE, loadData, saveData } from '../storage/store';

function Select({ label, value, onPress }) {
  return (
    <View style={{ marginBottom: 28 }}>
      <Text style={styles.label}>{label}</Text>
      <TouchableOpacity style={styles.select} onPress={onPress}>
        <Text style={styles.selectText}>{value ?? ''}</Text>
        <Text style={styles.caret}>▾</Text>
      </TouchableOpacity>
      <View style={styles.line} />
    </View>
  );
}

export default function RemoverScreen({ navigation }) {
  const [produto, setProduto] = useState(null);
  const [tipo, setTipo] = useState(null);
  const [quantidade, setQuantidade] = useState(null);

  const pick = async (items, setter) => {
    const chosen = prompt('Escolha: ' + items.join(', '));
    if (chosen && items.includes(chosen)) setter(chosen);
  };

  const handleRemover = async () => {
    if (!produto) return;
    const data = await loadData();
    const q = Number(quantidade || 0);

    if (produto === 'tubos') data.tubos = Math.max(0, data.tubos - q);
    else if (produto === 'adesivos') data.adesivos = Math.max(0, data.adesivos - q);
    else if (produto === 'rape') {
      if (!tipo) return;
      data.rapes[tipo] = Math.max(0, (data.rapes[tipo] || 0) - q);
    }
    await saveData(data);
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Remover</Text>

      <Select
        label="Produto"
        value={produto ? PRODUTOS.find(p => p.value === produto)?.label : undefined}
        onPress={() => pick(PRODUTOS.map(p => p.value), setProduto)}
      />

      {produto === 'rape' && (
        <Select label="Tipo" value={tipo ?? undefined} onPress={() => pick(TIPOS_RAPE, setTipo)} />
      )}

      <Select
        label="Quantidade"
        value={quantidade ?? undefined}
        onPress={() => pick(['1','2','5','10','15','20','25','50','100'], setQuantidade)}
      />

      <TouchableOpacity style={styles.btn} onPress={handleRemover}>
        <Text style={styles.btnText}>Remover</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000', padding: 24 },
  title: { color: '#fff', fontSize: 28, textAlign: 'center', marginBottom: 32 },
  label: { color: '#fff', fontSize: 20, marginBottom: 10 },
  select: { borderColor: '#fff', borderWidth: 1, borderRadius: 10, padding: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  selectText: { color: '#fff', fontSize: 18 },
  caret: { color: '#ddd', fontSize: 20 },
  line: { height: 1, backgroundColor: '#333', marginTop: 16 },
  btn: { backgroundColor: '#fff', paddingVertical: 16, borderRadius: 14, marginTop: 'auto' },
  btnText: { textAlign: 'center', fontSize: 20, color: '#000' }
});
