import React, { useState, useEffect, useRef } from "react";
import {
  Text,
  View,
  ScrollView,
  TextInput,
  Button,
  Alert,
  Animated,
  Linking,
  Pressable,
  Image,
} from "react-native";
import { useList } from "../infrastructure/storage";
import * as Haptics from "expo-haptics";
const cash = (cents: number) => "R$ " + (cents / 100).toFixed(2);
import { Title, Card, Field, Action } from "./components";
import { total } from "../domain/basket";
export default function App() {
  const [items, set] = useList<{ label: string; price: number }>();
  const pulse = useRef(new Animated.Value(1)).current;
  function add(label: string, price: number) {
    set([...items, { label, price }]);
    Haptics.selectionAsync();
    Animated.sequence(
      [1.12, 1].map((toValue) =>
        Animated.timing(pulse, {
          toValue,
          duration: 130,
          useNativeDriver: true,
        }),
      ),
    ).start();
  }

  return (
    <ScrollView
      style={{ backgroundColor: "#ecf3f0" }}
      contentContainerStyle={{ padding: 22, paddingVertical: 68, gap: 14 }}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={{ fontSize: 34, fontWeight: "900", color: "#215842" }}>
        Coffee Delivery
      </Text>
      <Animated.View style={{ transform: [{ scale: pulse }] }}>
        <Title>
          {items.length} cafés · {cash(total(items))}
        </Title>
      </Animated.View>
      {["Espresso", "Latte", "Mocha"].map((label, i) => (
        <Card key={label}>
          <Title>☕ {label}</Title>
          <Action
            title={"Adicionar · " + cash(700 + i * 250)}
            onPress={() => add(label, 700 + i * 250)}
          />
        </Card>
      ))}
      {items.map((x, i) => (
        <Action
          key={i}
          title={"Remover " + x.label}
          onPress={() => set(items.filter((_, k) => k !== i))}
        />
      ))}
      <Action
        title="Confirmar pedido"
        onPress={() => {
          if (items.length) {
            Alert.alert("Pedido confirmado");
            set([]);
          }
        }}
      />
    </ScrollView>
  );
}
