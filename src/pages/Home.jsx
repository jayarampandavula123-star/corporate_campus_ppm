import { Box, Button, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      height="100vh"
      flexDirection="column"
      gap={3}
    >
      <Typography variant="h4" fontWeight="bold">
        Corporate Campus PPM
      </Typography>

      <Button
        variant="contained"
        size="large"
        onClick={() => navigate("/scan")}
      >
        👷 Engineer
      </Button>

      <Button
        variant="outlined"
        size="large"
        onClick={() => navigate("/admin/login")}
      >
        👨‍💼 Admin
      </Button>
    </Box>
  );
}
