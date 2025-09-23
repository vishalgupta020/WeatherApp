export default class WeatherService {
  private static API_KEY = "50e3d1bdf3e244d0792d1078808d6a4f";
  private static BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

  static async fetchWeather(lat: number, lon: number) {
    const url = `${this.BASE_URL}?lat=${lat}&lon=${lon}&appid=${this.API_KEY}&units=metric`;
    const response = await fetch(url);
    if (!response.ok) throw new Error("Failed to fetch weather");
    return response.json();
  }
}
