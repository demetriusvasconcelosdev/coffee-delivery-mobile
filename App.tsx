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
import { useList } from "./useList";
import * as Haptics from "expo-haptics";
const parse = (s: string) => Math.round(100 * Number(s.replace(",", ".")));
const cash = (cents: number) => "R$ " + (cents / 100).toFixed(2);
const Title = ({ children }: React.PropsWithChildren) => (
  <Text style={{ fontSize: 21, fontWeight: "700", color: "#1b343a" }}>
    {children}
  </Text>
);
const Card = ({ children }: React.PropsWithChildren) => (
  <View
    style={{ padding: 18, gap: 12, borderRadius: 20, backgroundColor: "white" }}
  >
    {children}
  </View>
);
const Field = (p: React.ComponentProps<typeof TextInput>) => (
  <TextInput
    {...p}
    placeholderTextColor="#66737c"
    style={{
      padding: 16,
      backgroundColor: "white",
      color: "#182f38",
      borderRadius: 12,
      fontSize: 17,
    }}
  />
);
const Action = (p: React.ComponentProps<typeof Button>) => (
  <Button {...p} color="#21634b" />
);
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
          {items.length} cafés · {cash(items.reduce((s, x) => s + x.price, 0))}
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
