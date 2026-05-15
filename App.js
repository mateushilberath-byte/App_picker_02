import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableHighlight,
  Image,
  StyleSheet,
  SafeAreaView,
  ScrollView
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { styles } from './src/styles';

export default function App() {
  const [nome, setNome] = useState('');
  const [lanche, setLanche] = useState('Hambúrguer');
  const [observacao, setObservacao] = useState('');
  const [pedidoFeito, setPedidoFeito] = useState(false);

  const imagensLanches = {
    'Hambúrguer': require('./img/hamburger.png'),
    'Pizza': require('./img/pizza.png'),
    'Cachorro-quente': require('./img/hotdog.png'),
  };

  const confirmarPedido = () => {
    if (nome.trim() !== '') {
      setPedidoFeito(true);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.card}>
          <Text style={styles.titulo}>Lanchonete App</Text>

          <TextInput
            style={styles.input}
            placeholder="Digite seu nome"
            value={nome}
            onChangeText={setNome}
          />

          <Text style={styles.label}>Escolha seu lanche:</Text>
          <View style={styles.pickerContainer}>
            <Picker
              selectedValue={lanche}
              onValueChange={(itemValue) => setLanche(itemValue)}
              style={styles.picker}
            >
              <Picker.Item label="Hambúrguer" value="Hambúrguer" />
              <Picker.Item label="Pizza" value="Pizza" />
              <Picker.Item label="Cachorro-quente" value="Cachorro-quente" />
            </Picker>
          </View>

          <Image
            source={imagensLanches[lanche]}
            style={styles.imagemLanche}
            resizeMode="contain"
          />

          <TextInput
            style={[styles.input, styles.inputObs]}
            placeholder="Observações (ex: sem cebola)"
            value={observacao}
            onChangeText={setObservacao}
            multiline={true}
          />

          <TouchableHighlight
            style={styles.botao}
            underlayColor="#3e8e41"
            onPress={confirmarPedido}
          >
            <Text style={styles.textoBotao}>Fazer Pedido</Text>
          </TouchableHighlight>

          {pedidoFeito && (
            <View style={styles.resumo}>
              <Text style={styles.textoResumo}>Pedido de: {nome}</Text>
              <Text style={styles.textoResumo}>Lanche: {lanche}</Text>
              <Text style={styles.textoResumo}>Observação: {observacao}</Text>
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}