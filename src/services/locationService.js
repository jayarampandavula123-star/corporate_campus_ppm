import axios from "axios";

export async function getCurrentLocation() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject("Geolocation is not supported by your browser.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;

        try {
          const response = await axios.get(
            `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}`
          );

          const data = response.data;

          const address = data.address || {};

          const locationName =
            address.amenity ||
            address.building ||
            address.office ||
            address.road ||
            address.suburb ||
            "Current Location";

          const city =
            address.city ||
            address.town ||
            address.village ||
            address.county ||
            "";

          const state = address.state || "";

          resolve({
            latitude,
            longitude,
            address: `${locationName}, ${city}, ${state}`,
            mapLink: `https://maps.google.com/?q=${latitude},${longitude}`,
          });
        } catch (error) {
          reject(error);
        }
      },
      (error) => reject(error)
    );
  });
}