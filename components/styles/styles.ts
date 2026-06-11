import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    padding: 16,
    marginBottom: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#dddddd',
  },
  cabecalhoCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  nome: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  categoria: {
    fontSize: 12,
    backgroundColor: '#dbeafe',
    color: '#1d4ed8',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 12,
  },
  descricao: {
    fontSize: 14,
    color: '#4b5563',
    marginTop: 8,
  },
  status: {
    fontSize: 13,
    color: '#059669',
    marginTop: 8,
    fontWeight: '600',
  },
  botao: {
    backgroundColor: '#2563eb',
    width: 120,
    height: 36,
    marginTop: 12,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textoBotao: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
});