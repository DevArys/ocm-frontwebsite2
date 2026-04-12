"use client";

import { Button, Container, Typography } from "@mui/material";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  console.error(error);

  return (
    <Container sx={{ py: 10, textAlign: "center" }}>
      <Typography variant="h4" fontWeight={700} gutterBottom>
        Something went wrong
      </Typography>

      <Typography color="text.secondary" mb={3}>
        An unexpected error occurred. Please try again.
      </Typography>

      <Button variant="contained" onClick={() => reset()}>
        Try Again
      </Button>
    </Container>
  );
}
