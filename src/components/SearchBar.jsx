import { TextField } from "@mui/material";

export default function SearchBar({
    search,
    setSearch,
}) {
    return (
        <TextField
            fullWidth
            label="Search Engineer or Device"
            value={search}
            onChange={(e) =>
                setSearch(e.target.value)
            }
            sx={{ mb: 3 }}
        />
    );
}
