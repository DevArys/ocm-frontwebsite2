"use client";
import React, { useEffect } from "react";
import { Dialog, DialogContent, Typography, Box } from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { useRouter } from "next/navigation";

interface SuccessPopupProps {
  open: boolean;
  message: string;
  onClose: () => void;
}

export default function SuccessPopup({
  open,
  message,
  onClose,
}: SuccessPopupProps) {
  const router = useRouter();

  useEffect(() => {
    if (open) {
      const timer = setTimeout(() => {
        onClose();
        router.push("/"); // ✅ Redirect to home
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [open, onClose, router]);

  return (
    <Dialog
      open={open}
      PaperProps={{
        sx: {
          borderRadius: 4,
          p: 3,
          textAlign: "center",
          boxShadow: "0px 6px 20px rgba(0,0,0,0.15)",
        },
      }}
    >
      <DialogContent>
        <Box display="flex" justifyContent="center" mb={2}>
          <CheckCircleIcon sx={{ fontSize: 60, color: "#4caf50" }} />
        </Box>
        <Typography variant="h6" fontWeight={600}>
          {message}
        </Typography>
        <Typography variant="body2" sx={{ color: "gray", mt: 1 }}>
          Redirecting to home page...
        </Typography>
      </DialogContent>
    </Dialog>
  );
}
