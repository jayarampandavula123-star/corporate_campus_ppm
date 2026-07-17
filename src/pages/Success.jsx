import { Box, Typography, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function Success() {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        textAlign: "center",
        mt: 10,
      }}
    >
      <Typography variant="h4" color="green">
        ✅ Maintenance Submitted Successfully
      </Typography>

      <Typography sx={{ mt: 2 }}>
        Thank you. Your maintenance record has been saved.
      </Typography>

      <Button
        sx={{ mt: 4 }}
        variant="contained"
        onClick={() => navigate("/")}
      >
        Submit Another
      </Button>
    </Box>
  );
}