import AsyncStorage from "@react-native-async-storage/async-storage";

export default class CacheService {
  static async save<T>(key: string, data: T): Promise<void> {
    const cache = { data, timestamp: Date.now() };
    await AsyncStorage.setItem(key, JSON.stringify(cache));
  }

  static async get<T>(key: string, maxAge: number): Promise<T | null> {
    const cache = await AsyncStorage.getItem(key);
    if (!cache) return null;

    const { data, timestamp } = JSON.parse(cache);
    if (Date.now() - timestamp > maxAge) return null;

    return data as T;
  }
}
