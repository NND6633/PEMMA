import AsyncStorage from '@react-native-async-storage/async-storage';
export const save = async (key, value) => {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  } catch (e) { console.error('Failed to save to storage', e); }
};
export const load = async (key) => {
  try {
    const value = await AsyncStorage.getItem(key);
    return value ? JSON.parse(value) : null;
  } catch (e) { console.error('Failed to load from storage', e); return null; }
};