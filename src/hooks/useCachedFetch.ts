import {useState, useCallback, useEffect} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';


type CacheItem<T> = {timestamp: number; value: T};


export default function useCachedFetch<T>(key: string, maxAgeMs: number) {
const [data, setData] = useState<T | null>(null);
const [loading, setLoading] = useState<boolean>(true);


const load = useCallback(async () => {
setLoading(true);
try {
const raw = await AsyncStorage.getItem(key);
if (raw) {
const parsed: CacheItem<T> = JSON.parse(raw);
if (Date.now() - parsed.timestamp < maxAgeMs) {
setData(parsed.value);
setLoading(false);
return; // fresh cache — keep
}
}
// else mark loading true so caller can fetch
setLoading(false);
} catch (err) {
console.warn('cache read err', err);
setLoading(false);
}
}, [key, maxAgeMs]);


useEffect(() => {
load();
}, [load]);


const save = useCallback(async (value: T) => {
setData(value);
try {
const item: CacheItem<T> = {timestamp: Date.now(), value};
await AsyncStorage.setItem(key, JSON.stringify(item));
} catch (err) {
console.warn('cache save err', err);
}
}, [key]);


const refresh = useCallback(async () => {
setLoading(true);
try {
await AsyncStorage.removeItem(key);
} catch (err) {
console.warn('cache remove err', err);
}
setLoading(false);
await load();
}, [key, load]);


return {data, loading, setData: save, refresh};
}