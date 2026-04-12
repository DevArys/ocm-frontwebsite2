import Link from "next/link";
import { Button, Container, Typography } from "@mui/material";

export default function NotFound() {
  return (
    <Container sx={{ py: 10, textAlign: "center" }}>
      <Typography variant="h4">404 - Page Not Found</Typography>

      <Link href="/">
        <Button variant="contained" sx={{ mt: 3 }}>
          Go Home
        </Button>
      </Link>
    </Container>
  );
}
