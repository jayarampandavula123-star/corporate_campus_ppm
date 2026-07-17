import { Button } from "@mui/material";

export default function SubmitButton() {
  return (
    <Button
      variant="contained"
      size="large"
      fullWidth
      type="submit"
      sx={{ mt: 4 }}
    >
      Submit PPM
    </Button>
  );
}
