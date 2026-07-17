import { Grid, Paper, Typography } from "@mui/material";

export default function DashboardCards({ records }) {

  const total = records.length;

  const pending = records.filter(
    (r) => r.status === "Pending"
  ).length;

  const completed = records.filter(
    (r) => r.status === "Completed"
  ).length;

  const today = records.filter((r) => {
    const recordDate = new Date(r.inspection_time).toDateString();
    const todayDate = new Date().toDateString();

    return recordDate === todayDate;
  }).length;

  const cards = [
    {
      title: "Total Records",
      value: total,
    },
    {
      title: "Pending",
      value: pending,
    },
    {
      title: "Completed",
      value: completed,
    },
    {
      title: "Today's Jobs",
      value: today,
    },
  ];

  return (
    <Grid container spacing={3} sx={{ mb: 4 }}>
      {cards.map((card) => (
        <Grid item xs={12} sm={6} md={3} key={card.title}>
          <Paper
            elevation={3}
            sx={{
              p: 3,
              textAlign: "center",
            }}
          >
            <Typography variant="h6">
              {card.title}
            </Typography>

            <Typography
              variant="h4"
              color="primary"
            >
              {card.value}
            </Typography>
          </Paper>
        </Grid>
      ))}
    </Grid>
  );
}
