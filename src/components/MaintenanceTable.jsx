import { useState } from "react";

import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  FormControl,
  Select,
  MenuItem,
} from "@mui/material";

import VisibilityIcon from "@mui/icons-material/Visibility";

import MaintenanceDetailsDialog from "./MaintenanceDetailsDialog";
import { updateMaintenanceStatus } from "../services/adminService";

export default function MaintenanceTable({
  records,
  refreshRecords,
}) {
  const [open, setOpen] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState(null);

  const handleStatusChange = async (id, status) => {
    try {
      await updateMaintenanceStatus(id, status);

      if (refreshRecords) {
        await refreshRecords();
      }

      alert("Status Updated Successfully");
    } catch (err) {
      console.error(err);
      alert("Failed to update status");
    }
  };

  return (
    <>
      <TableContainer component={Paper} elevation={4}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>
                <b>Device</b>
              </TableCell>

              <TableCell>
                <b>Engineer</b>
              </TableCell>

              <TableCell>
                <b>Assistant</b>
              </TableCell>

              <TableCell>
                <b>Status</b>
              </TableCell>

              <TableCell>
                <b>Date</b>
              </TableCell>

              <TableCell align="center">
                <b>Details</b>
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {records.map((record) => (
              <TableRow hover key={record.id}>
                <TableCell>
                  {record.device_code}
                </TableCell>

                <TableCell>
                  {record.engineer_name}
                </TableCell>

                <TableCell>
                  {record.assistant_name}
                </TableCell>

                <TableCell sx={{ width: 180 }}>
                  <FormControl fullWidth size="small">
                    <Select
                      value={record.status}
                      onChange={(e) =>
                        handleStatusChange(
                          record.id,
                          e.target.value
                        )
                      }
                    >
                      <MenuItem value="Pending">
                        Pending
                      </MenuItem>

                      <MenuItem value="Completed">
                        Completed
                      </MenuItem>
                    </Select>
                  </FormControl>
                </TableCell>

                <TableCell>
                  {record.inspection_time
                    ? new Date(
                        record.inspection_time
                      ).toLocaleString()
                    : "-"}
                </TableCell>

                <TableCell align="center">
                  <IconButton
                    color="primary"
                    onClick={() => {
                      setSelectedRecord(record);
                      setOpen(true);
                    }}
                  >
                    <VisibilityIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <MaintenanceDetailsDialog
        open={open}
        onClose={() => {
          setOpen(false);
          setSelectedRecord(null);
        }}
        record={selectedRecord}
      />
    </>
  );
}
