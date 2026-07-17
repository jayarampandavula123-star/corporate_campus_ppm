import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Container,
  Typography,
  CircularProgress,
  Button,
  Box,
} from "@mui/material";

import LogoutIcon from "@mui/icons-material/Logout";

import DashboardCards from "../components/DashboardCards";
import SearchBar from "../components/SearchBar";
import StatusFilter from "../components/StatusFilter";
import MaintenanceTable from "../components/MaintenanceTable";

import { getAllMaintenanceRecords } from "../services/adminService";
import { logout } from "../services/authService";

export default function AdminDashboard() {
  const navigate = useNavigate();

  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");

  const loadRecords = async () => {
    try {
      const data = await getAllMaintenanceRecords();
      setRecords(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRecords();
  }, []);

  const handleLogout = async () => {
    await logout();
    navigate("/admin/login");
  };

  const filteredRecords = records.filter((record) => {
    const matchesSearch =
      record.device_code
        ?.toLowerCase()
        .includes(search.toLowerCase()) ||
      record.engineer_name
        ?.toLowerCase()
        .includes(search.toLowerCase()) ||
      record.assistant_name
        ?.toLowerCase()
        .includes(search.toLowerCase());

    const matchesStatus =
      status === "All" ||
      record.status === status;

    return matchesSearch && matchesStatus;
  });

  if (loading) {
    return (
      <Container
        sx={{
          mt: 10,
          textAlign: "center",
        }}
      >
        <CircularProgress />
      </Container>
    );
  }

  return (
    <Container
      maxWidth="xl"
      sx={{
        mt: 4,
        mb: 4,
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "flex-end",
          mb: 2,
        }}
      >
        <Button
          variant="outlined"
          color="error"
          startIcon={<LogoutIcon />}
          onClick={handleLogout}
        >
          Logout
        </Button>
      </Box>

      <Typography
        variant="h3"
        align="center"
        gutterBottom
        fontWeight="bold"
      >
        Corporate Campus PPM - Admin Dashboard
      </Typography>

      <DashboardCards records={records} />

      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      <StatusFilter
        status={status}
        setStatus={setStatus}
      />

      <MaintenanceTable
        records={filteredRecords}
        refreshRecords={loadRecords}
      />
    </Container>
  );
}
