import {
    FormControl,
    InputLabel,
    Select,
    MenuItem,
} from "@mui/material";

export default function StatusFilter({
    status,
    setStatus,
}) {
    return (
        <FormControl
            fullWidth
            sx={{ mb: 3 }}
        >
            <InputLabel>Status</InputLabel>

            <Select
                value={status}
                label="Status"
                onChange={(e) =>
                    setStatus(e.target.value)
                }
            >
                <MenuItem value="All">
                    All
                </MenuItem>

                <MenuItem value="Pending">
                    Pending
                </MenuItem>

                <MenuItem value="Completed">
                    Completed
                </MenuItem>
            </Select>
        </FormControl>
    );
}
