import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#050A0E',
    padding: 20,
    paddingTop: 50,
  },

  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#00FFD1',
    textAlign: 'center',
    marginBottom: 8,
  },

  subtitulo: {
    fontSize: 15,
    color: '#B8FFF4',
    textAlign: 'center',
    marginBottom: 20,
  },

  areaCategorias: {
    marginBottom: 15,
  },

  categoriaBotao: {
    backgroundColor: '#0B141A',
    borderWidth: 1,
    borderColor: '#00CED1',
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 20,
    marginRight: 10,
    height: 42,
    justifyContent: 'center',
    alignItems: 'center',
  },

  categoriaTexto: {
    color: '#00FFD1',
    fontWeight: 'bold',
  },

  painel: {
    backgroundColor: '#081E22',
    borderWidth: 1,
    borderColor: '#00FFD1',
    borderRadius: 16,
    padding: 16,
    marginBottom: 18,
    alignItems: 'center',
  },

  mensagem: {
    color: '#E6FFFB',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 8,
  },

  contador: {
    color: '#00FFD1',
    fontSize: 15,
    marginBottom: 12,
  },

  botaoPrincipal: {
    backgroundColor: '#00CED1',
    paddingVertical: 10,
    paddingHorizontal: 30,
    borderRadius: 12,
  },

  textoBotao: {
    color: '#050A0E',
    fontWeight: 'bold',
    fontSize: 15,
  },

  card: {
    backgroundColor: '#0B141A',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#12343A',
    padding: 16,
    marginBottom: 14,
  },

  cardTopo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  nomeItem: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#00FFD1',
  },

  status: {
    fontSize: 12,
    color: '#050A0E',
    backgroundColor: '#00FFD1',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 8,
    overflow: 'hidden',
  },

  descricao: {
    fontSize: 15,
    color: '#E6FFFB',
    marginTop: 10,
    marginBottom: 8,
  },

  categoria: {
    fontSize: 14,
    color: '#8BEDE4',
  },
});