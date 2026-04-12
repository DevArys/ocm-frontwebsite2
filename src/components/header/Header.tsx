"use client";

import {
  AppBar,
  Toolbar,
  Box,
  Typography,
  IconButton,
  InputBase,
  Stack,
  // Container,
  Badge,
  // Drawer,
  // List,
  // ListItem,
  // ListItemText,
  // BottomNavigation,
  // BottomNavigationAction,
  Dialog,
  Button,
} from "@mui/material";
import { use, useEffect, useState } from "react";
import { useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";
import Link from "next/link";
import { useRouter } from "next/navigation";

import SearchIcon from "@mui/icons-material/Search";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import MenuIcon from "@mui/icons-material/Menu";
// import HomeIcon from "@mui/icons-material/Home";
// import CategoryIcon from "@mui/icons-material/Category";
// import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import LogoutIcon from "@mui/icons-material/Logout";
import Login from "../auth/login";
import Signup from "../auth/Signup";
import ForgotPassword from "../auth/ForgotPassword";

import { categoryService } from "@/services/server/category.service";
import { cartService } from "@/services/client/cart.service";
import { Category } from "@/types/category.types";
import { User } from "@/types/user.types";
import { authService } from "@/services/client/auth.service";

export default function Header() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [bottomNav, setBottomNav] = useState(0);
  const [popupType, setPopupType] = useState<
    "login" | "signup" | "forgot" | null
  >(null);

  const [categories, setCategories] = useState<Category[]>([]);
  const [cartCount, setCartCount] = useState(0);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const router = useRouter();

  const handleLoginSuccess = () => {
    setPopupType(null);
    setIsLoggedIn(true);
    // setUser(user);
    fetchCartCount();
  };

  /* ================= CART COUNT ================= */
  const fetchCartCount = () => {
    cartService
      .getCart(userId || "")
      .then((cart) => {
        const totalQty = Array.isArray(cart.items)
          ? cart.items.reduce((sum: any, item: any) => sum + item.quantity, 0)
          : 0;

        setCartCount(totalQty);
      })
      .catch(() => setCartCount(0));
  };

  /* ================= LOGOUT ================= */
  const handleLogout = () => {
    // localStorage.removeItem("isLoggedIn");
    authService.logout();

    setIsLoggedIn(false);
    setCartCount(0);

    window.dispatchEvent(new Event("cart-updated"));
    window.dispatchEvent(new Event("auth-changed"));

    router.push("/");
  };

  useEffect(() => {
    if (isLoggedIn) {
      authService.getCurrentUser().then((userData) => {
        setUserId(userData.id);
      });
    } else {
      setUserId(null);
    }
  }, [isLoggedIn]);
  /* ================= EFFECTS ================= */
  useEffect(() => {
    categoryService.getAll().then((data) => {
      const hpCategories = data.filter((c) => c.hpStatus === true);
      setCategories(hpCategories);
    });

    fetchCartCount();

    // 🔐 initial auth check
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsLoggedIn(localStorage.getItem("isLoggedIn") === "true");

    // 🔔 listeners
    const handleAuthChange = () => {
      setIsLoggedIn(localStorage.getItem("isLoggedIn") === "true");
    };

    const handleOpenLogin = () => {
      setPopupType("login");
    };

    window.addEventListener("cart-updated", fetchCartCount);
    window.addEventListener("auth-changed", handleAuthChange);
    window.addEventListener("open-login", handleOpenLogin);

    return () => {
      window.removeEventListener("cart-updated", fetchCartCount);
      window.removeEventListener("auth-changed", handleAuthChange);
      window.removeEventListener("open-login", handleOpenLogin);
    };
  }, []);

  // const handleCategoryClick = (customUrl: string) => {
  //   router.push(`/category/${customUrl}`);
  //   setDrawerOpen(false);
  // };

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{ bgcolor: "#fff", color: "#000", borderBottom: "1px solid #eee" }}
      >
        <Toolbar sx={{ justifyContent: "space-between", py: 1 }}>
          <Stack direction="row" alignItems="center" spacing={1}>
            {isMobile && (
              <IconButton onClick={() => setDrawerOpen(true)}>
                <MenuIcon />
              </IconButton>
            )}

            <Link href="/" style={{ textDecoration: "none", color: "inherit" }}>
              <Typography
                variant="h6"
                fontWeight={700}
                sx={{ color: "#673ab7" }}
              >
                OCMBakery
              </Typography>
            </Link>
          </Stack>

          {!isMobile && (
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                bgcolor: "#f5f5f5",
                borderRadius: 2,
                px: 1.5,
                minWidth: 500,
              }}
            >
              <SearchIcon sx={{ mr: 1 }} />
              <InputBase placeholder='Search for "chocolate cake"' fullWidth />
            </Box>
          )}

          <Stack direction="row" alignItems="center" spacing={2}>
            {!isLoggedIn ? (
              <IconButton onClick={() => setPopupType("login")}>
                <PersonOutlineIcon />
              </IconButton>
            ) : (
              <IconButton onClick={handleLogout}>
                <LogoutIcon />
              </IconButton>
            )}

            <Link href="/cart">
              <IconButton>
                <Badge badgeContent={cartCount} color="error">
                  <ShoppingCartOutlinedIcon />
                </Badge>
              </IconButton>
            </Link>
          </Stack>
        </Toolbar>
      </AppBar>

      <Dialog open={popupType !== null} onClose={() => setPopupType(null)}>
        {popupType === "login" && <Login onClose={handleLoginSuccess} />}
        {popupType === "signup" && (
          <Signup
            onClose={() => setPopupType(null)}
            onLoginClick={() => setPopupType(null)}
          />
        )}
        {popupType === "forgot" && (
          <ForgotPassword
            onClose={() => setPopupType(null)}
            onBackToLogin={() => setPopupType(null)}
          />
        )}
      </Dialog>
    </>
  );
}
