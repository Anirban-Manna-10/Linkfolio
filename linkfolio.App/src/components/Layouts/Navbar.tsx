import React, { useState, useEffect } from "react";
import { AppBar, Toolbar, Box, Button, IconButton } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import "bootstrap/dist/css/bootstrap.min.css";
import { Container } from "react-bootstrap";
import Login from "../Auths/Login";
import SignUpPage from "../Auths/Signup";
import { useAppDispatch, useAppSelector } from "../../Redux/hooks";
import { increment } from "../../Redux/Slices/counter";



const Navbar: React.FC = () => {
  const [shrink, setShrink] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);



  useEffect(() => {
    const handleScroll = () => {
      setShrink(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const [isLModalOpen, setIsLModalOpen] = useState<boolean>(false);
  const [isSModalOpen, setIsSModalOpen] = useState<boolean>(false);

    const handleSignUpModal = () => {
      setIsLModalOpen((_) => false);
      setIsSModalOpen((_) => true);
    };

  const handleLoginClose = () => {
    setIsLModalOpen(false);
  };

  const handleSignupClose = () => {
    setIsSModalOpen(false);
  };

  const count = useAppSelector((state) => state.counter);
  const dispatch = useAppDispatch()
  return (
    <>
      <AppBar
        position="sticky"
        sx={{
          boxShadow: "none",
          transition: "all 0.3s ease-in-out",
          height: shrink ? 60 : 80,
          justifyContent: "center",
          top: shrink ? "15px" : 0,
          background: "none",
          left: 0,
          right: 0,
          zIndex : 1
        }}
      >
        <Container
          style={{
            height: "100%",
            width: "100%",
            background: "rgba(255, 255, 255, 0.50)",
            backdropFilter: "blur(10px)",
          }}
          className={`${shrink ? "rounded-pill" : ""}`}
        >
          <Toolbar
            sx={{
              transition: "all 0.3s ease",
              width: shrink ? "90%" : "100%",
              height: "100%",
              margin: "auto",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              px: { xs: 1.5, md: 3 },
            }}
          >
            {/* Left Logo */}
            <div
              style={{ height: "100%", padding: "10px 0", cursor: "pointer" }}
            >
              <img
                src="assets/company_logo.png"
                alt="logo"
                style={{ height: "100%" }}
              />
            </div>
            <Button onClick={() => dispatch(increment())}>Count : {count}</Button>
            {/* Desktop Menu */}
            <Box
              className="d-none d-md-flex"
              sx={{
                flexGrow: 1,
                justifyContent: "center",
                gap: 3,
              }}
            >
              
              {["Features", "Testimonials", "Pricing"].map((item) => (
                <Button
                  key={item}
                  sx={{
                    textTransform: "none",
                    color: "black",
                    fontWeight: 500,
                    fontSize: "1rem",
                    position: "relative",
                    "&::after": {
                      content: '""',
                      position: "absolute",
                      width: "0%",
                      height: "2px",
                      bottom: -2,
                      left: 0,
                      backgroundColor: "#6366f1",
                      transition: "width 0.3s ease-in-out",
                    },
                    "&:hover::after": { width: "100%" },
                    "&:hover": { color: "#4f46e5" },
                  }}
                >
                  {item}
                </Button>
              ))}
            </Box>

            {/* Right Section - Buttons + Mobile Menu */}
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: { xs: 1, md: 2 },
              }}
            >
              {/* Sign In */}
              <Button
                sx={{
                  textTransform: "none",
                  color: "black",
                  border: "1px solid #e5e7eb",
                  borderRadius: "20px",
                  px: { xs: 1.5, md: 2.5 },
                  fontSize: { xs: "0.75rem", md: "0.9rem" },
                  "&:hover": {
                    border: "1px solid #6366f1",
                    color: "#4f46e5",
                    background: "rgba(99,102,241,0.05)",
                  },
                }}
                onClick={() => setIsLModalOpen(true)}
              >
                Sign In
              </Button>

              {/* Get Started */}
              <Button
                sx={{
                  textTransform: "none",
                  background: "linear-gradient(90deg, #6366f1, #ec4899)",
                  color: "white",
                  borderRadius: "20px",
                  px: { xs: 2, md: 3 },
                  fontWeight: 600,
                  fontSize: { xs: "0.75rem", md: "0.9rem" },
                  letterSpacing: "0.3px",
                  "&:hover": {
                    transform: "scale(1.05)",
                    boxShadow: "0 4px 15px rgba(99,102,241,0.4)",
                    background: "linear-gradient(90deg, #4f46e5, #db2777)",
                  },
                }}
                onClick={() => setIsSModalOpen(true)}
              >
                Get Started
              </Button>

              {/* Mobile Menu Button */}
              <IconButton
                edge="end"
                color="inherit"
                aria-label="menu"
                className="d-md-none"
                onClick={() => setMobileOpen(true)}
              >
                <MenuIcon sx={{ color: "black" }} />
              </IconButton>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Mobile Drawer Menu */}
      {mobileOpen && (
        <>
          {/* Mobile Sidebar Menu */}
          <Box
            sx={{
              position: "fixed",
              top: 0,
              right: mobileOpen ? 0 : "-100%", // slide in/out
              width: "280px",
              height: "100vh",
              background: "white",
              zIndex: 1300,
              display: "flex",
              flexDirection: "column",
              p: 3,
              boxShadow: "-2px 0 10px rgba(0,0,0,0.1)",
              transition: "right 0.3s ease-in-out",
            }}
          >
            {/* Close Button */}
            <IconButton
              sx={{ position: "absolute", top: 20, right: 20 }}
              onClick={() => setMobileOpen(false)}
            >
              <CloseIcon />
            </IconButton>

            {/* Menu Links */}
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                gap: 2,
                mt: 6,
              }}
            >
              {["Features", "Testimonials", "Pricing"].map((item) => (
                <Button
                  key={item}
                  sx={{
                    textTransform: "none",
                    color: "black",
                    fontSize: "1.1rem",
                    justifyContent: "flex-start",
                    width: "100%",
                    "&:hover": { color: "#4f46e5" },
                  }}
                  onClick={() => setMobileOpen(false)}
                >
                  {item}
                </Button>
              ))}

              {/* Auth Buttons */}
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 2,
                  mt: 4,
                  width: "100%",
                }}
              >
                <Button
                  fullWidth
                  sx={{
                    textTransform: "none",
                    border: "1px solid #e5e7eb",
                    borderRadius: "20px",
                    px: 3,
                    "&:hover": {
                      border: "1px solid #6366f1",
                      color: "#4f46e5",
                    },
                  }}
                >
                  Sign In
                </Button>
                <Button
                  fullWidth
                  sx={{
                    textTransform: "none",
                    background: "linear-gradient(90deg, #6366f1, #ec4899)",
                    color: "white",
                    borderRadius: "20px",
                    px: 3,
                    fontWeight: 600,
                    "&:hover": {
                      transform: "scale(1.05)",
                      background: "linear-gradient(90deg, #4f46e5, #db2777)",
                    },
                  }}
                >
                  Get Started
                </Button>
              </Box>
            </Box>
          </Box>
        </>
      )}
        <Login handleClose={handleLoginClose} open={isLModalOpen} handleSignUpModal={handleSignUpModal}/>
        <SignUpPage handleClose={handleSignupClose} open={isSModalOpen}/>
    </>
  );
};

export default Navbar;
