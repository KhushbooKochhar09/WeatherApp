export type WeatherResponse = {
name: string;
main: {temp: number; humidity: number};
weather: {description: string; main: string}[];
};


const OPENWEATHER_KEY =  '9a08f5ca06b2d7b415a6c417872c065b';


export async function fetchWeatherByCoords(lat: number, lon: number): Promise<WeatherResponse> {
if (!OPENWEATHER_KEY) throw new Error('OPENWEATHER_API_KEY not set');
const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${OPENWEATHER_KEY}`;
const res = await fetch(url);
if (!res.ok) throw new Error('Weather API error');
const json = await res.json();
// map only fields needed
return {
name: json.name,
main: {temp: json.main.temp, humidity: json.main.humidity},
weather: json.weather,
};
}