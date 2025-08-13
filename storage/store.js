import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'ESTOQUE_RAPEH_V1';

const DEFAULT_DATA = {
  tubos: 0,
  adesivos: 0,
  rapes: {
    Tsunu: 0, Menta: 0, 'Paricá': 0, 'Pixurí': 0, 'Samaúma': 0, 'Veia de Pajé': 0,
    '7 Ervas': 0, 'Cumarú': 0, 'Rainha da Floresta': 0, 'Mulateiro': 0,
    'Anis Estrelado': 0, Murici: 0, Sansara: 0
  }
};

export async function loadData() {
  const raw = await AsyncStorage.getItem(KEY);
  if (!raw) {
    await AsyncStorage.setItem(KEY, JSON.stringify(DEFAULT_DATA));
    return { ...DEFAULT_DATA };
  }
  try {
    return JSON.parse(raw);
  } catch {
    await AsyncStorage.setItem(KEY, JSON.stringify(DEFAULT_DATA));
    return { ...DEFAULT_DATA };
  }
}

export async function saveData(data) {
  await AsyncStorage.setItem(KEY, JSON.stringify(data));
}

export const PRODUTOS = [
  { label: 'Tubos (unid.)', value: 'tubos', tipo: 'unidade' },
  { label: 'Adesivos (unid.)', value: 'adesivos', tipo: 'unidade' },
  { label: 'Rapé (gramas)', value: 'rape', tipo: 'gramas' }
];

export const TIPOS_RAPE = Object.keys(DEFAULT_DATA.rapes);

export const QUANTIDADES = ['1','2','5','10','15','20','25','50','100'];
