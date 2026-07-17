import { AppBar, Toolbar, Typography } from "@mui/material";
import EngineeringIcon from "@mui/icons-material/Engineering";

export default function Header() {
  return (
    <AppBar position="static" color="primary">
      <Toolbar>
        <EngineeringIcon sx={{ mr: 2 }} />

        <Typography variant="h6" fontWeight="bold">
          Corporate Campus PPM
        </Typography>
      </Toolbar>
    </AppBar>
  );
}