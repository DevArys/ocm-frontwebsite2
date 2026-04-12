"use client";
import React, { useState } from "react";
import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  Divider,
  Stack,
  Tabs,
  Tab,
} from "@mui/material";
import Image from "next/image";
import GoogleIcon from "@mui/icons-material/Google";
import FacebookIcon from "@mui/icons-material/Facebook";
import { useRouter } from "next/navigation";
import SuccessPopup from "./SuccessPopup";
// import { LoginCredentials, ApiResponse } from "@/lib/types/auth.types";
import { authService } from "@/services/client/auth.service";
import { useOtpTimer } from "@/hooks/useOtpTimer";

type LoginProps = {
  onClose?: () => void;
};

export default function LoginScreen({ onClose }: LoginProps) {
  const router = useRouter();

  const [tab, setTab] = useState(0);
  const [mobile, setMobile] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  // const [phone, setPhone] = useState("");
  // const [otp, setOtp] = useState("");
  // const [step, setStep] = useState<"PHONE" | "OTP">("PHONE");
  const [loading, setLoading] = useState(false);
  const { timeLeft, startTimer, canResend } = useOtpTimer(60);

  // const [loginData, setLoginData] = useState<LoginCredentials>({
  // 	username: "",
  // 	password: "",
  // });

  const [popupOpen, setPopupOpen] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");

  // const handleTabChange = (_: unknown, newValue: number) => {
  // 	setTab(newValue);
  // 	setOtpSent(false);
  // };

  /* ================= SEND OTP (NO REDIRECT) ================= */
  const handleSendOtp = async () => {
    if (!mobile || mobile.length !== 10) {
      alert("Please enter valid mobile number");
      return;
    }

    setLoading(true);
    try {
      await authService.sendOtp({ mobile });
      setOtpSent(true);
      setPopupMessage("OTP sent successfully!");
      setPopupOpen(true); // ✅ info popup only
    } catch (err) {
      console.error(err);
      alert("OTP send failed");
    } finally {
      setLoading(false);
    }
  };
  /*================== Resend OTP ===================*/
  const resendOtp = async () => {
    if (!canResend) return;
    setLoading(true);
    try {
      await authService.sendOtp({ mobile });
      startTimer();
      setPopupMessage("OTP resent");
      setPopupOpen(true);
    } catch {
      console.error("Failed to resend OTP");
      setPopupMessage("Failed to resend OTP");
      setPopupOpen(true);
    } finally {
      if (onClose) {
        onClose();
      }
      setLoading(true);
    }
  };
  /* ================= VERIFY OTP ================= */
  const handleVerifyOtp = async () => {
    if (!otp) {
      alert("Please enter OTP");
      return;
    }

    setLoading(true);
    try {
      const { user, message } = await authService.verifyOtp({ mobile, otp });
      console.log(user, "user");

      setPopupMessage(message);
      setPopupOpen(true);
      router.push("/");

      // ✅ CLOSE LOGIN POPUP
      if (onClose) {
        onClose();
      }
    } catch (err) {
      console.error(err);
      alert("OTP verification failed");
    } finally {
      setLoading(false);
    }
  };

  /* ================= USERNAME / PASSWORD LOGIN ================= */
  // const handleLogin = async () => {
  // 	if (!loginData.username || !loginData.password) {
  // 		alert("Please enter username & password");
  // 		return;
  // 	}

  // 	setLoading(true);
  // 	try {
  // 		const response = await fetch("http://localhost:8085/api/auth/login", {
  // 			method: "POST",
  // 			headers: { "Content-Type": "application/json" },
  // 			body: JSON.stringify(loginData),
  // 		});

  // 		const data: ApiResponse = await response.json();

  // 		if (response.ok) {
  // 			localStorage.setItem("isLoggedIn", "true");

  // 			window.dispatchEvent(new Event("auth-changed"));
  // 			window.dispatchEvent(new Event("cart-updated"));

  // 			setPopupMessage("Login successful!");
  // 			setPopupOpen(true);

  // 			if (onClose) onClose();

  // 			const redirectPath = localStorage.getItem("redirectAfterLogin");
  // 			if (redirectPath) {
  // 				localStorage.removeItem("redirectAfterLogin");
  // 				router.push(redirectPath);
  // 			}
  // 		} else {
  // 			alert(data.message || "Invalid credentials");
  // 		}
  // 	} catch (err) {
  // 		console.error(err);
  // 		alert("Login failed");
  // 	} finally {
  // 		setLoading(false);
  // 	}
  // };

  return (
    <Container
      maxWidth="xl"
      sx={{
        flex: 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        p: { xs: 3, md: 6 },
        bgcolor: "white",
        boxShadow: { md: "-4px 0 20px rgba(0,0,0,0.05)" },
        borderRadius: { xs: 3, md: 0 },
        minHeight: { xs: "auto", md: "80vh" },
      }}
    >
      {/* ---------- RIGHT LOGIN ---------- */}
      <Box>
        <Stack spacing={3} sx={{ width: "100%", maxWidth: 400 }}>
          <Box
            sx={{ flex: 1.1, display: "flex", justifyContent: "center", p: 3 }}
          >
            <Image
              src="/logo/logo.png"
              alt="Anvi Bakery & Cafe"
              width={150}
              height={150}
              style={{ maxWidth: "100%", height: "auto", borderRadius: "12px" }}
            />
          </Box>

          <Box textAlign="center">
            <Typography variant="h5" fontWeight={700}>
              Welcome to Online Cake Mart 🍰
            </Typography>
            {/* <Typography variant="body1" sx={{ color: "gray", mt: 1 }}>
              Book your table for special moments
            </Typography> */}
          </Box>

          <Tabs value={tab} centered>
            <Tab label="Mobile OTP" />
            {/*<Tab label="Username / Password" />*/}
          </Tabs>

          {tab === 0 && (
            <>
              {!otpSent ? (
                <Stack spacing={2.5}>
                  <TextField
                    label="Enter Mobile Number"
                    fullWidth
                    value={mobile}
                    type="tel"
                    // maxLength={10}
                    placeholder="Enter 10 digits"
                    inputProps={{ inputMode: "numeric", maxLength: 10 }}
                    onChange={(e) => setMobile(e.target.value)}
                    prefix="+91 "
                  />
                  <Button fullWidth variant="contained" onClick={handleSendOtp}>
                    {loading ? "Sending..." : "Send OTP"}
                  </Button>
                </Stack>
              ) : (
                <>
                  <Stack spacing={2.5}>
                    <TextField
                      label="Enter OTP"
                      fullWidth
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                    />

                    <Button
                      fullWidth
                      variant="contained"
                      onClick={handleVerifyOtp}
                    >
                      {loading ? "Verifying..." : "Verify OTP"}
                    </Button>
                  </Stack>
                  <div className="mt-3 text-sm">
                    {canResend ? (
                      <button onClick={resendOtp} className="text-blue-600">
                        Resend OTP
                      </button>
                    ) : (
                      <span>Resend OTP in {timeLeft}s</span>
                    )}
                  </div>
                </>
              )}
            </>
          )}

          {/*tab === 1 && (
						<Stack spacing={2.5}>
							<TextField
								label="Username"
								fullWidth
								value={loginData.username}
								onChange={(e) =>
									setLoginData({ ...loginData, username: e.target.value })
								}
							/>
							<TextField
								label="Password"
								fullWidth
								type="password"
								value={loginData.password}
								onChange={(e) =>
									setLoginData({ ...loginData, password: e.target.value })
								}
							/>
							<Button fullWidth variant="contained" onClick={handleLogin}>
								{loading ? "Logging in..." : "Login"}
							</Button>
						</Stack>
					)*/}

          <Divider>or continue with</Divider>

          <Stack spacing={2}>
            <Button fullWidth variant="outlined" startIcon={<GoogleIcon />}>
              Continue with Google
            </Button>
            <Button fullWidth variant="outlined" startIcon={<FacebookIcon />}>
              Continue with Facebook
            </Button>
          </Stack>
        </Stack>
      </Box>

      <SuccessPopup
        open={popupOpen}
        message={popupMessage}
        onClose={() => setPopupOpen(false)}
      />
    </Container>
  );
}
