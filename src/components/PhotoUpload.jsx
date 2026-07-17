import {
  Button,
  Typography,
  Stack
} from "@mui/material";

import CameraAltIcon from "@mui/icons-material/CameraAlt";

export default function PhotoUpload({ onChange, photo }) {
  return (
    <Stack spacing={2}>
      <Typography fontWeight="bold">
        Upload Maintenance Photo
      </Typography>

      <Button
        variant="contained"
        component="label"
        startIcon={<CameraAltIcon />}
      >
        Capture Photo

        <input
          hidden
          type="file"
          accept="image/*"
          capture="environment"
          onChange={onChange}
        />
      </Button>

      {photo && (
        <Typography color="green">
            ✅ {photo.name}
        </Typography>
      )}
    </Stack>
  );
}
