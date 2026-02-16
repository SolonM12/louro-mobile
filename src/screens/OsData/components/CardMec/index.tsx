import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";

// Card de medições – versão React Native (Expo / CLI)

function Item({ label, min, max, v1, v2, muted }) {
  return (
    <View style={[styles.item, muted && styles.muted]}>
      <Text style={styles.label}>{label}</Text>

      <View style={styles.row}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>Min {min}</Text>
        </View>
        {max ? (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>Max {max}</Text>
          </View>
        ) : null}
      </View>

      <View style={styles.row}>
        <View style={styles.value}>
          <Text style={styles.valueText}>#1 {v1}</Text>
        </View>
        <View style={styles.value}>
          <Text style={styles.valueText}>#2 {v2}</Text>
        </View>
      </View>
    </View>
  );
}

export default function CardMec() {
  return (
    <>
      <View style={styles.card}>
        <Text style={styles.subtitle}>Componente: Eixo</Text>

        <Item label="ØD1 – Assento Rolamento LOA" min="70,002" max="70,021" v1="70,008" v2="70,008" />
        <Item label="ØD2 – Assento Rolamento LA" min="70,002" max="70,021" v1="70,013" v2="70,013" />
        <Item label="ØAP – Assento Polia LA" min="60,011" max="60,030" v1="60,015" v2="60,015" />
        <Item label="L – Distância entre encostos" min="494 ±0,3" v1="494,10" v2="—" />
      </View>

      <View style={styles.card}>
        <Text style={styles.subtitle}>Componente: Tampas</Text>

        <Item label="ØD1 LA – Cubo Rolamento" min="150,000" max="150,018" v1="150,013" v2="150,013" />
        <Item label="ØD1 LOA – Cubo Rolamento" min="150,000" max="150,018" v1="150,010" v2="150,010" />
      </View>

      <View style={styles.card}>
        <Text style={styles.subtitle}>Batimento e Flange</Text>

        <Item label="ØE1 – Batimento de Eixo" min="±0,06" v1="0,02" v2="0,02" />
        <Item label="ØP1 – Perpendicularidade" min="—" v1="—" v2="—" muted />
        <Item label="ØC1 – Concentricidade" min="—" v1="—" v2="—" muted />
        <Item label="ØEF – Batimento Tampa" min="—" v1="—" v2="—" muted />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
    padding: 16,
    width:'100%',
  },
  card: {
    backgroundColor: "#020617",
    borderRadius: 20,
    width:300,
    padding: 16,
    marginBottom: 16,
  },
  title: {
    color: "#e5e7eb",
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 6,
  },
  subtitle: {
    color: "#38bdf8",
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 12,
  },
  item: {
    marginBottom: 16,
  },
  muted: {
    opacity: 0.4,
  },
  label: {
    color: "#f8fafc",
    fontSize: 13,
    marginBottom: 6,
  },
  row: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 6,
    flexWrap: "wrap",
  },
  badge: {
    backgroundColor: "#1e293b",
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 999,
  },
  badgeText: {
    color: "#94a3b8",
    fontSize: 11,
  },
  value: {
    backgroundColor: "#7c2d12",
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 12,
  },
  valueText: {
    color: "#fde68a",
    fontWeight: "700",
    fontSize: 13,
  },
});