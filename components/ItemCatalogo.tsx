import React from 'react';
import { View, Text, Pressable } from 'react-native';

import { styles } from './styles/styles';
type ItemCatalogoProps = {
  nome: string;
  descricao: string;
  categoria: string;
  status: string;
  onPress: () => void;
};

export default function ItemCatalogo({
  nome,
  descricao,
  categoria,
  status,
  onPress,
}: ItemCatalogoProps) {
  return (
    <View style={styles.card}>
      <View style={styles.cabecalhoCard}>
        <Text style={styles.nome}>{nome}</Text>
        <Text style={styles.categoria}>{categoria}</Text>
      </View>

      <Text style={styles.descricao}>{descricao}</Text>

      <Text style={styles.status}>Status: {status}</Text>

      <Pressable style={styles.botao} onPress={onPress}>
        <Text style={styles.textoBotao}>Selecionar</Text>
      </Pressable>
    </View>
  );
}