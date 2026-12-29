
import { useCallback, useEffect, useState } from "react";
import axios from "axios";

import {
  Box,
  Button,
  CircularProgress,
  Container,
  Paper,
  Typography,
  Stack,
  Chip,
  LinearProgress,
} from "@mui/material";

import WifiOffRoundedIcon from "@mui/icons-material/WifiOffRounded";
import CloudOffRoundedIcon from "@mui/icons-material/CloudOffRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import RefreshRoundedIcon from "@mui/icons-material/RefreshRounded";
import DnsRoundedIcon from "@mui/icons-material/DnsRounded";
import StorageRoundedIcon from "@mui/icons-material/StorageRounded";
import NetworkCheckRoundedIcon from "@mui/icons-material/NetworkCheckRounded";

interface HealthCheckProps {
  children: React.ReactNode;
}

type HealthStatus = "checking" | "healthy" | "offline" | "server-error";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  (import.meta.env.PROD
    ? "https://nexbasket-backend.onrender.com/api"
    : "http://localhost:8000/api");

const HEALTH_API = `${API_BASE_URL.replace(/\/+$/, "")}/health/health`;

const HealthCheck = ({ children }: HealthCheckProps) => {
  const [status, setStatus] = useState<HealthStatus>("checking");
  const [databaseConnected, setDatabaseConnected] = useState(false);
  const [responseTime, setResponseTime] = useState<number | null>(null);
  const [lastChecked, setLastChecked] = useState<string>("");

  const checkHealth = useCallback(async () => {
    if (!navigator.onLine) {
      setStatus("offline");
      return;
    }

    setStatus("checking");

    const startTime = Date.now();

    try {
      const response = await axios.get(HEALTH_API, {
        headers: {
          Accept: "application/json",
        },
        timeout: 10000,
      });

      const isHealthy =
        response.status === 200 &&
        response.data.success === true &&
        response.data.database?.connected === true;

      setDatabaseConnected(
        response.data.database?.connected === true
      );

      setResponseTime(Date.now() - startTime);
      setLastChecked(new Date().toLocaleTimeString());

      setStatus(isHealthy ? "healthy" : "server-error");

    } catch (error) {
      setStatus(
        !navigator.onLine ? "offline" : "server-error"
      );

      setDatabaseConnected(false);
      setResponseTime(null);
      setLastChecked(new Date().toLocaleTimeString());
    }
  }, []);

  useEffect(() => {
    const initialCheckTimer = window.setTimeout(checkHealth, 0);

    const handleOnline = () => checkHealth();
    const handleOffline = () => setStatus("offline");

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.clearTimeout(initialCheckTimer);
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, [checkHealth]);

  // Healthy: show all application pages
  if (status === "healthy") {
    return <>{children}</>;
  }

  const isChecking = status === "checking";
  const isOffline = status === "offline";

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #f0f4ff 0%, #f8fafc 100%)",
        p: 2,
      }}
    >
      <Container maxWidth="sm">
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, sm: 5 },
            borderRadius: 5,
            textAlign: "center",
            border: "1px solid #e5eaf2",
            boxShadow: "0 20px 60px rgba(30, 50, 90, 0.08)",
          }}
        >
          {/* Main Icon */}
          <Box
            sx={{
              width: 90,
              height: 90,
              borderRadius: "50%",
              mx: "auto",
              mb: 3,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              bgcolor: isChecking
                ? "#eaf1ff"
                : isOffline
                ? "#fff0f0"
                : "#fff4e5",
            }}
          >
            {isChecking ? (
              <CircularProgress size={45} thickness={4} />
            ) : isOffline ? (
              <WifiOffRoundedIcon
                sx={{ fontSize: 48, color: "#e53935" }}
              />
            ) : (
              <CloudOffRoundedIcon
                sx={{ fontSize: 48, color: "#ed8b00" }}
              />
            )}
          </Box>

          <Typography
            variant="h4"
            // fontWeight={800}
            color="#172033"
            gutterBottom
          >
            {isChecking
              ? "Checking System"
              : isOffline
              ? "Internet Disconnected"
              : "Server Unavailable"}
          </Typography>

          <Typography
            color="text.secondary"
            sx={{ mb: 4, lineHeight: 1.8 }}
          >
            {isChecking
              ? "Please wait while we verify your server and network connection."
              : isOffline
              ? "Your internet connection appears to be unavailable. Please check your network."
              : "We are unable to connect to our backend server. Please try again shortly."}
          </Typography>

          {/* Status Information */}
          <Stack spacing={1.5} sx={{ mb: 3 }}>
            <StatusRow
              icon={<NetworkCheckRoundedIcon />}
              title="Internet Connection"
              value={
                navigator.onLine ? "Online" : "Offline"
              }
              healthy={navigator.onLine}
              checking={isChecking}
            />

            <StatusRow
              icon={<DnsRoundedIcon />}
              title="Backend Server"
              value={
                isChecking
                  ? "Checking..."
                  : status === "server-error"
                  ? "Unavailable"
                  : "Waiting"
              }
              healthy={false}
              checking={isChecking}
            />

            <StatusRow
              icon={<StorageRoundedIcon />}
              title="Database"
              value={
                isChecking
                  ? "Checking..."
                  : databaseConnected
                  ? "Connected"
                  : "Unavailable"
              }
              healthy={databaseConnected}
              checking={isChecking}
            />
          </Stack>

          {isChecking && (
            <LinearProgress
              sx={{
                borderRadius: 5,
                height: 6,
                mb: 3,
              }}
            />
          )}

          <Button
            fullWidth
            variant="contained"
            size="large"
            disabled={isChecking}
            onClick={checkHealth}
            startIcon={<RefreshRoundedIcon />}
            sx={{
              py: 1.5,
              borderRadius: 3,
              textTransform: "none",
              fontWeight: 700,
              fontSize: 16,
              boxShadow: "none",
              "&:hover": {
                boxShadow: "0 8px 20px rgba(25, 118, 210, 0.2)",
              },
            }}
          >
            {isChecking ? "Checking Connection..." : "Retry Connection"}
          </Button>

          <Typography
            variant="caption"
            color="text.secondary"
            // display="block"
            sx={{ mt: 3 }}
          >
            {responseTime !== null &&
              `Response time: ${responseTime} ms`}
            {lastChecked && ` • Last checked: ${lastChecked}`}
          </Typography>

          <Chip
            size="small"
            label={
              isChecking
                ? "System verification in progress"
                : "Connection issue detected"
            }
            sx={{ mt: 2 }}
          />
        </Paper>
      </Container>
    </Box>
  );
};

// Reusable status row
interface StatusRowProps {
  icon: React.ReactNode;
  title: string;
  value: string;
  healthy: boolean;
  checking: boolean;
}

const StatusRow = ({
  icon,
  title,
  value,
  healthy,
  checking,
}: StatusRowProps) => (
  <Stack
    // direction="row"
    // alignItems="center/"
    // justifyContent="space-between"
    sx={{
      p: 1.5,
      borderRadius: 2,
      bgcolor: "#f8fafc",
      border: "1px solid #edf0f5",
    }}
  >
    <Stack direction="row" spacing={1.5}>
      <Box sx={{ color: "#64748b", display: "flex" }}>
        {icon}
      </Box>

      <Typography>
        {title}
      </Typography>
    </Stack>

    <Chip
      size="small"
      icon={
        checking ? undefined : (
          healthy ? (
            <CheckCircleRoundedIcon />
          ) : (
            <CloudOffRoundedIcon />
          )
        )
      }
      label={value}
      color={checking ? "default" : healthy ? "success" : "error"}
      variant="outlined"
    />
  </Stack>
);

export default HealthCheck;
