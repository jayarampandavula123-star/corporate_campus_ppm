import { Card, CardContent, Typography, Link } from "@mui/material";
import LocationOnIcon from "@mui/icons-material/LocationOn";

export default function LocationCard({ address, mapLink }) {
  return (
    <Card sx={{ mt: 2, mb: 2 }}>
      <CardContent>
        <Typography
          variant="subtitle1"
          fontWeight="bold"
          display="flex"
          alignItems="center"
        >
          <LocationOnIcon color="error" sx={{ mr: 1 }} />
          Current Location
        </Typography>

        <Typography sx={{ mt: 1 }}>
          {address || "Fetching location..."}
        </Typography>

        {mapLink && (
          <Link
            href={mapLink}
            target="_blank"
            rel="noopener noreferrer"
            underline="hover"
            sx={{ mt: 1, display: "block" }}
          >
            📍 View on Google Maps
          </Link>
        )}
      </CardContent>
    </Card>
  );
}