import React, { useState } from "react";
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity, Button, Linking } from "react-native";

const historyData = [
  { id: "1", name: "ShadowLux", date: "20 Oct, 11:00", price: "R3400", duration: "3 hours", origin: "Johannesburg", phone: "+27111234567", avatar: require("../assets/avatar1.png") },
  { id: "2", name: "Mutala Muhammed Guard", date: "10 Oct, 14:00", price: "R600", duration: "1 hour", origin: "Pretoria", phone: "+27119876543", avatar: require("../assets/avatar2.png") },
  { id: "3", name: "VLP Guard", date: "15 Sept, 7:00", price: "R821", duration: "2.5 hours", origin: "Durban", phone: "+27314567890", avatar: require("../assets/avatar3.png") },
  { id: "4", name: "Black and White Security", date: "10 Sept, 9:00", price: "R2100", duration: "5 hours", origin: "Cape Town", phone: "+27217654321", avatar: require("../assets/avatar4.png") },
];

export default function HistoryScreen() {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const handlePress = (id: string) => {
    setSelectedId(selectedId === id ? null : id);
  };

  const callGuardian = (phone: string) => {
    Linking.openURL(`tel:${phone}`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Previous Guardians</Text>

      <FlatList
        data={historyData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => handlePress(item.id)}>
            <View style={styles.item}>
              <Image source={item.avatar} style={styles.avatar} />
              <View style={styles.details}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.date}>{item.date}</Text>
              </View>
              <Text style={styles.price}>{item.price}</Text>
            </View>

            {selectedId === item.id && (
              <View style={styles.expanded}>
                <Text>Origin: {item.origin}</Text>
                <Text>Duration: {item.duration}</Text>
                <Button title="Call Guardian" onPress={() => callGuardian(item.phone)} />
              </View>
            )}
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 15,
  },
  details: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
  },
  date: {
    fontSize: 14,
    color: "#666",
  },
  price: {
    fontSize: 16,
    fontWeight: "600",
  },
  expanded: {
    marginLeft: 65,
    marginBottom: 15,
    backgroundColor: "#f9f9f9",
    padding: 10,
    borderRadius: 8,
  },
});
