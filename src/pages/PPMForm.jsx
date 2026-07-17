import { useEffect, useState } from "react";
import {
  Container,
  Paper,
  Typography,
  TextField,
  CircularProgress,
  Divider,
} from "@mui/material";

import { useNavigate, useParams } from "react-router-dom";

import Header from "../components/Header";
import LocationCard from "../components/LocationCard";
import PhotoUpload from "../components/PhotoUpload";
import Checklist from "../components/Checklist";
import SubmitButton from "../components/SubmitButton";

import { getCurrentLocation } from "../services/locationService";
import { uploadPhoto } from "../services/photoService";
import { saveMaintenanceRecord } from "../services/ppmService";
import { getDevice } from "../services/deviceService";

export default function PPMForm() {
  const navigate = useNavigate();
  const { deviceCode } = useParams();

  const [loadingLocation, setLoadingLocation] = useState(true);
  const [loadingDevice, setLoadingDevice] = useState(true);

  const [device, setDevice] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    assistant: "",
    remarks: "",
    hvac: false,
    dg: false,
    electrical: false,
    photo: null,
    address: "",
    mapLink: "",
    latitude: "",
    longitude: "",
  });

  useEffect(() => {
    async function loadLocation() {
      try {
        const location = await getCurrentLocation();

        setFormData((prev) => ({
          ...prev,
          ...location,
        }));
      } catch (err) {
        console.error("Location Error:", err);
      } finally {
        setLoadingLocation(false);
      }
    }

    async function loadDevice() {
      try {
        // If URL contains a device code, use it.
        // Otherwise default to HVAC001 for local testing.
        const data = await getDevice(deviceCode || "HVAC001");
        setDevice(data);
      } catch (err) {
        console.error("Device Error:", err);
      } finally {
        setLoadingDevice(false);
      }
    }

    loadLocation();
    loadDevice();
  }, [deviceCode]);

  const handleChange = (e) => {
    const { name, value, checked, type } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handlePhoto = (e) => {
    setFormData((prev) => ({
      ...prev,
      photo: e.target.files[0],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      let photoUrl = "";

      if (formData.photo) {
        photoUrl = await uploadPhoto(formData.photo);
      }

      await saveMaintenanceRecord({
        device_code: device.device_code,
        engineer_name: formData.name,
        assistant_name: formData.assistant,
        inspection_time: new Date().toISOString(),
        location: formData.address,
        latitude: formData.latitude,
        longitude: formData.longitude,
        map_link: formData.mapLink,
        photo_url: photoUrl,
        hvac: formData.hvac,
        dg: formData.dg,
        electrical: formData.electrical,
        remarks: formData.remarks,
        status: "Pending",
      });

      alert("Maintenance Record Saved Successfully!");

      navigate("/success");
    } catch (error) {
      console.error("Submit Error:", error);
      alert(error.message || "Failed to save maintenance record.");
    }
  };

  return (
    <>
      <Header />

      <Container maxWidth="sm" sx={{ mt: 4, mb: 4 }}>
        <Paper elevation={4} sx={{ p: 4 }}>
          <Typography variant="h4" align="center" gutterBottom>
            Preventive Maintenance Form
          </Typography>

          <Divider sx={{ mb: 3 }} />

          {loadingDevice ? (
            <CircularProgress />
          ) : (
            device && (
              <>
                <Typography
                  variant="h6"
                  color="primary"
                  gutterBottom
                >
                  Device Details
                </Typography>

                <Typography>
                  <strong>Device Code:</strong> {device.device_code}
                </Typography>

                <Typography>
                  <strong>Device Name:</strong> {device.device_name}
                </Typography>

                <Typography>
                  <strong>Category:</strong> {device.category}
                </Typography>

                <Typography sx={{ mb: 3 }}>
                  <strong>Location:</strong> {device.location}
                </Typography>

                <Divider sx={{ mb: 3 }} />
              </>
            )
          )}

          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              required
              margin="normal"
              label="Engineer Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
            />

            <TextField
              fullWidth
              margin="normal"
              label="Assistant Name"
              name="assistant"
              value={formData.assistant}
              onChange={handleChange}
            />

            <TextField
              fullWidth
              margin="normal"
              label="Inspection Time"
              value={new Date().toLocaleString()}
              InputProps={{
                readOnly: true,
              }}
            />

            {loadingLocation ? (
              <CircularProgress sx={{ mt: 3 }} />
            ) : (
              <LocationCard
                address={formData.address}
                mapLink={formData.mapLink}
              />
            )}

            <PhotoUpload
              photo={formData.photo}
              onChange={handlePhoto}
            />

            <Checklist
              formData={formData}
              handleChange={handleChange}
            />

            <TextField
              fullWidth
              multiline
              rows={4}
              margin="normal"
              label="Remarks"
              name="remarks"
              value={formData.remarks}
              onChange={handleChange}
            />

            <SubmitButton />
          </form>
        </Paper>
      </Container>
    </>
  );
}
