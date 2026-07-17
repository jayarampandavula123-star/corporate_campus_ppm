import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Grid,
  Divider,
  Chip,
  Box,
  Link,
} from "@mui/material";

import RoomIcon from "@mui/icons-material/Room";
import PersonIcon from "@mui/icons-material/Person";
import EngineeringIcon from "@mui/icons-material/Engineering";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import AssignmentIcon from "@mui/icons-material/Assignment";

export default function MaintenanceDetailsDialog({
  open,
  onClose,
  record,
}) {
  if (!record) return null;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
    >
      <DialogTitle sx={{ fontWeight: "bold" }}>
        Maintenance Record Details
      </DialogTitle>

      <DialogContent dividers>
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Typography variant="h6" gutterBottom>
              Device Information
            </Typography>

            <Divider sx={{ mb: 2 }} />

            <Typography>
              <strong>Device Code:</strong>{" "}
              {record.device_code}
            </Typography>

            <Typography>
              <strong>Status:</strong>{" "}
              <Chip
                label={record.status}
                color={
                  record.status === "Completed"
                    ? "success"
                    : "warning"
                }
                size="small"
              />
            </Typography>

            <Typography sx={{ mt: 2 }}>
              <EngineeringIcon
                fontSize="small"
                sx={{ mr: 1 }}
              />
              {record.engineer_name}
            </Typography>

            <Typography>
              <PersonIcon
                fontSize="small"
                sx={{ mr: 1 }}
              />
              {record.assistant_name}
            </Typography>

            <Typography sx={{ mt: 2 }}>
              <CalendarMonthIcon
                fontSize="small"
                sx={{ mr: 1 }}
              />

              {new Date(
                record.inspection_time
              ).toLocaleString()}
            </Typography>
          </Grid>

          <Grid item xs={12} md={6}>
            <Typography variant="h6" gutterBottom>
              Location
            </Typography>

            <Divider sx={{ mb: 2 }} />

            <Typography>
              {record.location}
            </Typography>

            <Typography>
              Latitude : {record.latitude}
            </Typography>

            <Typography>
              Longitude : {record.longitude}
            </Typography>

            {record.map_link && (
              <Link
                href={record.map_link}
                target="_blank"
                underline="hover"
                sx={{
                  display: "flex",
                  mt: 2,
                  alignItems: "center",
                }}
              >
                <RoomIcon sx={{ mr: 1 }} />
                Open Google Maps
              </Link>
            )}
          </Grid>

          <Grid item xs={12}>
            <Typography variant="h6">
              Checklist
            </Typography>

            <Divider sx={{ mb: 2 }} />

            <Box
              sx={{
                display: "flex",
                gap: 2,
                flexWrap: "wrap",
              }}
            >
              <Chip
                label={`HVAC : ${
                  record.hvac ? "✔" : "✘"
                }`}
                color={
                  record.hvac
                    ? "success"
                    : "default"
                }
              />

              <Chip
                label={`DG : ${
                  record.dg ? "✔" : "✘"
                }`}
                color={
                  record.dg
                    ? "success"
                    : "default"
                }
              />

              <Chip
                label={`Electrical : ${
                  record.electrical
                    ? "✔"
                    : "✘"
                }`}
                color={
                  record.electrical
                    ? "success"
                    : "default"
                }
              />
            </Box>
          </Grid>

          <Grid item xs={12}>
            <Typography variant="h6">
              Remarks
            </Typography>

            <Divider sx={{ mb: 2 }} />

            <Typography>
              {record.remarks || "No remarks"}
            </Typography>
          </Grid>

          <Grid item xs={12}>
            <Typography variant="h6">
              Maintenance Photo
            </Typography>

            <Divider sx={{ mb: 2 }} />

            {record.photo_url ? (
              <Box
                component="img"
                src={record.photo_url}
                alt="Maintenance"
                sx={{
                  width: "100%",
                  borderRadius: 2,
                  maxHeight: 450,
                  objectFit: "contain",
                }}
              />
            ) : (
              <Typography>
                No Photo Uploaded
              </Typography>
            )}
          </Grid>
        </Grid>
      </DialogContent>

      <DialogActions>
        <Button
          variant="contained"
          onClick={onClose}
        >
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
}
