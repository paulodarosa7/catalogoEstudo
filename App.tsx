import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  ScrollView,
  Pressable,
} from 'react-native';

import ItemCatalogo from './components/ItemCatalogo';
import { styles } from './components/styles/styles';

type ItemEstudo = {
  id: string;
  nome: string;
  descricao: string;
  categoria: string;
  status: string;
};

const dados: ItemEstudo[] = [
  {
    id: '1',
    nome: 'React Native',
    descricao: 'Framework usado para criar aplicativos mobile.',
    categoria: 'Mobile',
    status: 'Em estudo',
  },
  {
    id: '2',
    nome: 'Expo',
    descricao: 'Ferramenta que facilita a criação e execução do projeto.',
    categoria: 'Ferramenta',
    status: 'Praticando',
  },
  {
    id: '3',
    nome: 'TypeScript',
    descricao: 'Linguagem que adiciona tipagem ao JavaScript.',
    categoria: 'Linguagem',
    status: 'Em estudo',
  },
  {
    id: '4',
    nome: 'Props',
    descricao: 'Usadas para passar informações para componentes.',
    categoria: 'React',
    status: 'Revisado',
  },
  
  {
    id: '5',
    nome: 'State',
    descricao: 'Controla informações que mudam na tela.',
    categoria: 'React',
    status: 'Praticando',
  },
  {
    id: '6',
    nome: 'Flexbox',
    descricao: 'Ajuda a organizar os elementos na tela.',
    categoria: 'Estilo',
    status: 'Revisado',
  },
];

export default function App() {
  const [itemSelecionado, setItemSelecionado] = useState<string>(
    'Nenhum item selecionado'
  );

  const [contador, setContador] = useState<number>(0);

  function selecionarItem(nome: string): void {
    setItemSelecionado(nome);
    setContador(contador + 1);
  }

  function limparSelecao(): void {
    setItemSelecionado('Nenhum item selecionado');
    setContador(0);
  }

  return (
    <View style={styles.container}>
      <View style={styles.conteudo}>
        <Text style={styles.titulo}>Catálogo de Estudos</Text>

        <Text style={styles.subtitulo}>
          Lista de conteúdos estudados na disciplina de Desenvolvimento para
          Dispositivos Móveis.
        </Text>

        <View style={styles.painel}>
          <Text style={styles.textoPainel}>Item selecionado:</Text>

          <Text style={styles.itemSelecionado}>{itemSelecionado}</Text>

          <Text style={styles.contador}>
            Quantidade de seleções: {contador}
          </Text>

          <Pressable style={styles.botaoLimpar} onPress={limparSelecao}>
            <Text style={styles.textoBotao}>Limpar seleção</Text>
          </Pressable>
        </View>

        <Text style={styles.tituloSecao}>Categorias</Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.areaCategorias}
        >
          <View style={styles.categoriaBox}>
            <Text style={styles.textoCategoria}>Mobile</Text>
          </View>

          <View style={styles.categoriaBox}>
            <Text style={styles.textoCategoria}>React</Text>
          </View>

          <View style={styles.categoriaBox}>
            <Text style={styles.textoCategoria}>Ferramenta</Text>
          </View>

          <View style={styles.categoriaBox}>
            <Text style={styles.textoCategoria}>Linguagem</Text>
          </View>

          <View style={styles.categoriaBox}>
            <Text style={styles.textoCategoria}>Estilo</Text>
          </View>
        </ScrollView>

        <Text style={styles.tituloSecao}>Conteúdos</Text>

        <FlatList
          data={dados}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ItemCatalogo
              nome={item.nome}
              descricao={item.descricao}
              categoria={item.categoria}
              status={item.status}
              onPress={() => selecionarItem(item.nome)}
            />
          )}
        />
      </View>
    </View>
  );
}