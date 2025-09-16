import React, { useState } from "react";
import { View, Text, Button, TouchableOpacity} from "react-native";
// import InputProduct from "../Components/input/input.js";
// import ShoppingList from "../Components/lista/listadeCompras.js";
import styles from "./styles";

export default function App() {
  const [count, setCount] = useState(0);
  const [counTen, setCountTen] = useState(10);
  const [countHund, setCountHund] = useState(100);

  function handleClick(){
    console.log("Botão foi clicado");
    setCount(val => val+1);
    setCountTen(val => val+10);
    setCountHund(val => val+100);

  }
  // const [items, setItems] = useState<string[]>(["Maçã", "Banana", "Melancia"]);

  // const addItem = (item: string) => {
  //   setItems((prev) => [...prev, item]);
  // };

  return (
    <View style={styles.container}>
      <Text style={styles.bla}>Teste de netState</Text>
      <View style={styles.buttonWrapper}>
        <TouchableOpacity style={styles.bigButton} onPress={handleClick}>
          <Text style={styles.buttonText}>Click aqui</Text>
        </TouchableOpacity>
      </View>
      <Text>Contador 1: {count}</Text>
      <Text>Contador 10: {counTen}</Text>
      <Text>Contador 100: {countHund}</Text>
      {/* <Text style={styles.title}>Lista de Compras</Text>
      <InputProduct onAdd={addItem} />
      <ShoppingList items={items} /> */}
    </View>
  );
}