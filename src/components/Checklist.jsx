import {
  FormGroup,
  FormControlLabel,
  Checkbox,
  Typography
} from "@mui/material";

export default function Checklist({ formData, handleChange }) {
  return (
    <>
      <Typography
        variant="h6"
        sx={{ mt: 3, mb: 1 }}
      >
        PPM Checklist
      </Typography>

      <FormGroup>
        <FormControlLabel
          control={
            <Checkbox
              name="hvac"
              checked={formData.hvac}
              onChange={handleChange}
            />
          }
          label="HVAC"
        />

        <FormControlLabel
          control={
            <Checkbox
              name="dg"
              checked={formData.dg}
              onChange={handleChange}
            />
          }
          label="Diesel Generator"
        />

        <FormControlLabel
          control={
            <Checkbox
              name="electrical"
              checked={formData.electrical}
              onChange={handleChange}
            />
          }
          label="Electrical Panel"
        />
      </FormGroup>
    </>
  );
}
