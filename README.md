# 🌦️ Weather Dashboard

A React Native app to view the **current weather** based on your location.  
It uses the **OpenWeatherMap API**, requests device **geolocation permission**, and supports **skeleton loading** with **offline caching**.

---

## ✨ Features

- **Current Weather** → shows temperature, condition, humidity, and city name  
- **Geolocation** → asks for location permission and fetches weather for your coordinates  
- **Skeleton Loader** → shimmer-style placeholders while fetching data  
- **Local Caching (AsyncStorage)** → caches results and revalidates every **15 minutes**  
- **Pull-to-refresh** → swipe down to fetch updated weather data  
- **Error Handling** → shows alert if location or API fetch fails  

---

## 📸 Screenshots  

![alt text](<Screenshot 2025-09-27 at 8.14.55 PM.png>)

---

## 📂 Project Structure

```
src/
 ├─ components/
 │   ├─ WeatherCard.tsx       # Displays temperature, humidity, condition
 │   └─ SkeletonLoader.tsx    # Animated loading placeholder
 ├─ hooks/
 │   └─ useCachedFetch.ts     # Cache + revalidation logic
 ├─ screens/
 │   └─ HomeScreen.tsx        # Main weather screen
 ├─ services/
 │   └─ weatherService.ts     # API integration (OpenWeatherMap)
 └─ utils/
     └─ location.ts           # Geolocation + permissions
```

---

## 🔑 Setup

1. Get an API key from [OpenWeatherMap](https://openweathermap.org/api).  
2. Create a **`.env`** file in the project root:

```env
OPENWEATHER_API_KEY=YOUR_API_KEY
```
---

## 📖 How It Works

- On launch → requests location permission (`whenInUse`)  
- If granted → fetches weather from **OpenWeatherMap** for your lat/lon  
- Shows a **skeleton loader** while fetching  
- Saves response in AsyncStorage with a timestamp  
- If cache < 15 min → uses cached data (no API call)  
- Pull-to-refresh → clears cache and re-fetches  

---

## 🚀 Future Improvements

- Add **5-day weather forecast** view  
- Show **weather icons** from OpenWeatherMap  
- Support **Dark Mode**  
- Improve error messages and add retry button  

---

## 📄 License

This project is licensed under the **MIT License**.
