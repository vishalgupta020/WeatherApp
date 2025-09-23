import React, { useEffect, useState } from "react";
import { View, Text, PermissionsAndroid, Platform, Alert } from "react-native";
import Geolocation from "@react-native-community/geolocation";
import WeatherService from "../services/WeatherService";
import CacheService from "../services/CacheService";
import SkeletonLoader from "../components/SkeletonLoader";
import WeatherCard from "../components/WeatherCard";

interface WeatherData {
  main: { temp: number; humidity: number };
  weather: { description: string }[];
}

const WeatherScreen: React.FC = () => {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);

  const requestLocationPermission = async (): Promise<boolean> => {
    if (Platform.OS === "android") {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
      );
      return granted === PermissionsAndroid.RESULTS.GRANTED;
    }
    return true;
  };

  useEffect(() => {
    const loadWeather = async () => {
      const cached = await CacheService.get<WeatherData>("weather", 15 * 60 * 1000);
      if (cached) {
        setWeather(cached);
        setLoading(false);
        return;
      }

      const hasPermission = await requestLocationPermission();
      if (!hasPermission) {
        Alert.alert("Permission Denied", "Location permission denied");
        return;
      }

      Geolocation.getCurrentPosition(
        async (position) => {
          try {
            const data = await WeatherService.fetchWeather(
              position.coords.latitude,
              position.coords.longitude
            );
            setWeather(data);
            await CacheService.save("weather", data);
          } catch (error) {
            Alert.alert("Error", "Error fetching weather");
          } finally {
            setLoading(false);
          }
        },
        (error) => {
          Alert.alert("Error", "Error getting location: " + error.message);
          setLoading(false);
        }
      );
    };

    loadWeather();
  }, []);

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      {loading ? (
        <SkeletonLoader />
      ) : weather ? (
        <WeatherCard
          temperature={weather.main.temp}
          condition={weather.weather[0].description}
          humidity={weather.main.humidity}
        />
      ) : (
        <Text>Unable to fetch weather data</Text>
      )}
    </View>
  );
};

export default WeatherScreen;
