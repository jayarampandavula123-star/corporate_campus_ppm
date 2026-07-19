import { Box, Button, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { BarcodeScanner } from "@capacitor-mlkit/barcode-scanning";

export default function ScanQR() {
  const navigate = useNavigate();

  const startScan = async () => {
    try {
      // Request permission
      const permission = await BarcodeScanner.requestPermissions();

      if (permission.camera !== "granted") {
        alert("Camera permission denied");
        return;
      }

      // Scan QR
      const result = await BarcodeScanner.scan();

      if (result.barcodes.length > 0) {
        let value = result.barcodes[0].displayValue;

        if (!value) return;

        value = value.trim();

        // Existing QR contains URL
        if (value.startsWith("http")) {
          value = value.split("/").pop();
        }

        navigate(`/ppm/${value}`);
      }
    } catch (err) {
      console.error(err);
      alert("Scanning cancelled");
    }
  };

  return (
    <Box
      display="flex"
      flexDirection="column"
      justifyContent="center"
      alignItems="center"
      height="100vh"
      gap={3}
    >
      <Typography variant="h4">
        Scan Equipment QR
      </Typography>

      <Button
        variant="contained"
        size="large"
        onClick={startScan}
      >
        Start Scanning
      </Button>
    </Box>
  );
}
