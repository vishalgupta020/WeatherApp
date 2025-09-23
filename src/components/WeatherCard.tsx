import React from "react";
import { View, Text, StyleSheet } from "react-native";

interface Props {
  temperature: number;
  condition: string;
  humidity: number;
}

const WeatherCard: React.FC<Props> = ({ temperature, condition, humidity }) => {
  return (
    <View style={styles.card}>
      <Text style={styles.temp}>{temperature}°C</Text>
      <Text>{condition}</Text>
      <Text>Humidity: {humidity}%</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    padding: 20,
    backgroundColor: "#f1f1f1",
    borderRadius: 12,
    alignItems: "center"
  },
  temp: {
    fontSize: 32,
    fontWeight: "bold"
  }
});

export default WeatherCard;
