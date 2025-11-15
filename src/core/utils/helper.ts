export function getExpTimestamp(seconds: number) {
    const currentTimeMillis = Date.now();
    const secondsIntoMillis = seconds * 1000;
    const expirationTimeMillis = currentTimeMillis + secondsIntoMillis;
  
    return Math.floor(expirationTimeMillis / 1000);
}
  
export async function reverseGeocodingAPI(lat: number, lon: number) {
    const resp = await fetch(
      `https://api.geoapify.com/v1/geocode/reverse?lat=${lat}&lon=${lon}&apiKey=${Bun.env.GEOAPIFY_API_KEY}`
    );
    const jsonResp = await resp.json();
    const data = jsonResp?.features[0]?.properties;
    return data;
}