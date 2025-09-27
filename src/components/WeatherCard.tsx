import React from 'react';
import {View, Text, StyleSheet} from 'react-native';


export type WeatherResponse = {
name: string;
main: {temp: number; humidity: number};
weather: {description: string; main: string}[];
};


const WeatherCard: React.FC<{data: WeatherResponse}> = ({data}) => {
const {name, main, weather} = data;
return (
  <View style={styles.card}>
     <Text style={styles.city}>{name}</Text>
     <Text style={styles.temp}>{Math.round(main.temp)}°C</Text>
     <Text style={styles.condition}>{weather[0]?.description}</Text>
     <Text style={styles.humidity}>Humidity: {main.humidity}%</Text>
  </View>
);
};


const styles = StyleSheet.create({
card: {
padding: 20,
borderRadius: 12,
backgroundColor: '#f3f6fb',
shadowColor: '#000',
shadowOpacity: 0.08,
shadowRadius: 6,
elevation: 2,
},
city: {fontSize: 20, fontWeight: '700'},
temp: {fontSize: 48, fontWeight: '800', marginVertical: 8},
condition: {fontSize: 16, textTransform: 'capitalize'},
humidity: {marginTop: 8, color: '#555'},
});


export default WeatherCard;