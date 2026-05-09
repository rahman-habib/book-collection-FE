import React, { useState } from "react";
import {
  Box,
  Button,
  Stack,
  TextField,
  Typography,
  Card,
  CardContent,
} from "@mui/material";

// ================= LOGIN COMPONENT =================
export function LoginForm({ onLogin }) {
  const [data, setData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      if (onLogin) {
        await onLogin(data);
      }

      setLoading(false);
    } catch (err) {
      console.log(err);
      setLoading(false);
    }
  };

  return (
    <Card
      sx={{
        p: 3,
        borderRadius: 4,
        background: "rgba(15,23,42,0.9)",
        color: "white",
        border: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      <CardContent>
        <Typography variant="h5" fontWeight="bold" mb={2}>
          Login
        </Typography>

        <form onSubmit={handleSubmit}>
          <Stack spacing={2}>
            <TextField
              name="email"
              label="Email"
              value={data.email}
              onChange={handleChange}
              fullWidth
              InputLabelProps={{ style: { color: "#94a3b8" } }}
              sx={{ input: { color: "white" } }}
            />

            <TextField
              name="password"
              type="password"
              label="Password"
              value={data.password}
              onChange={handleChange}
              fullWidth
              InputLabelProps={{ style: { color: "#94a3b8" } }}
              sx={{ input: { color: "white" } }}
            />

            <Button
              type="submit"
              variant="contained"
              disabled={loading}
              sx={{
                py: 1.5,
                borderRadius: 3,
                background:
                  "linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)",
              }}
            >
              {loading ? "Loading..." : "Login"}
            </Button>
          </Stack>
        </form>
      </CardContent>
    </Card>
  );
}

// ================= SIGNUP COMPONENT =================
export function SignupForm({ onSignup }) {
  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      if (data.password !== data.confirmPassword) {
        alert("Passwords do not match");
        setLoading(false);
        return;
      }

      if (onSignup) {
        await onSignup(data);
      }

      setLoading(false);
    } catch (err) {
      console.log(err);
      setLoading(false);
    }
  };

  return (
    <Card
      sx={{
        p: 3,
        borderRadius: 4,
        background: "rgba(15,23,42,0.9)",
        color: "white",
        border: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      <CardContent>
        <Typography variant="h5" fontWeight="bold" mb={2}>
          Sign Up
        </Typography>

        <form onSubmit={handleSubmit}>
          <Stack spacing={2}>
            <TextField
              name="name"
              label="Full Name"
              value={data.name}
              onChange={handleChange}
              fullWidth
              InputLabelProps={{ style: { color: "#94a3b8" } }}
              sx={{ input: { color: "white" } }}
            />

            <TextField
              name="email"
              label="Email"
              value={data.email}
              onChange={handleChange}
              fullWidth
              InputLabelProps={{ style: { color: "#94a3b8" } }}
              sx={{ input: { color: "white" } }}
            />

            <TextField
              name="password"
              type="password"
              label="Password"
              value={data.password}
              onChange={handleChange}
              fullWidth
              InputLabelProps={{ style: { color: "#94a3b8" } }}
              sx={{ input: { color: "white" } }}
            />

            <TextField
              name="confirmPassword"
              type="password"
              label="Confirm Password"
              value={data.confirmPassword}
              onChange={handleChange}
              fullWidth
              InputLabelProps={{ style: { color: "#94a3b8" } }}
              sx={{ input: { color: "white" } }}
            />

            <Button
              type="submit"
              variant="contained"
              disabled={loading}
              sx={{
                py: 1.5,
                borderRadius: 3,
                background:
                  "linear-gradient(135deg, #7c3aed 0%, #c026d3 100%)",
              }}
            >
              {loading ? "Loading..." : "Create Account"}
            </Button>
          </Stack>
        </form>
      </CardContent>
    </Card>
  );
}
