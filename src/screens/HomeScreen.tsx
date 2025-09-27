import React, {useEffect, useState} from 'react';
import {View, Text, StyleSheet, RefreshControl, ScrollView, Alert} from 'react-native';
import {getCurrentPosition} from '../utils/location';
import {fetchWeatherByCoords, WeatherResponse} from '../services/weatherService';
import WeatherCard from '../components/WeatherCard';
import SkeletonLoader from '../components/SkeletonLoader';
import useCachedFetch from '../hooks/useCachedFetch';



const CACHE_KEY = 'weather_cache_v1';
const REVALIDATE_MS = 15 * 60 * 1000; // 15 minutes


const HomeScreen: React.FC = () => {
const [coords, setCoords] = useState<{lat: number; lon: number} | null>(null);
const {data, loading, refresh, setData} = useCachedFetch<WeatherResponse | null>(CACHE_KEY, REVALIDATE_MS);


useEffect(() => {
// try to get cached data first (hook does this), then get location
(async () => {
try {
const pos = await getCurrentPosition();
setCoords({lat: pos.coords.latitude, lon: pos.coords.longitude});
} catch (err: any) {
Alert.alert('Location error', err.message || 'Unable to get location');
}
})();
}, []);


useEffect(() => {
if (!coords) return;
(async () => {
try {
const resp = await fetchWeatherByCoords(coords.lat, coords.lon);
setData(resp);
} catch (err) {
console.warn('fetch error', err);
}
})();
}, [coords]);


return (
<ScrollView
contentContainerStyle={styles.container}
refreshControl={<RefreshControl refreshing={loading} onRefresh={refresh} />}>
<Text style={styles.title}>Top Headlines</Text>
{/* replace title if you want 'Top Headlines' w.r.t earlier project; for weather app use: */}
<Text style={styles.header}>Current Weather</Text>


{loading && !data ? (
<SkeletonLoader />
) : data ? (
<WeatherCard data={data} />
) : (
<View style={styles.center}>
<Text>No data — pull to refresh</Text>
</View>
)}
</ScrollView>
);
};


const styles = StyleSheet.create({
container: {padding: 16, flexGrow: 1},
title: {fontSize: 18, fontWeight: '600', marginBottom: 8},
header: {fontSize: 24, fontWeight: '700', marginBottom: 16, color: '#1e88e5'},
center: {flex: 1, alignItems: 'center', justifyContent: 'center', marginTop: 50},
});


export default HomeScreen;