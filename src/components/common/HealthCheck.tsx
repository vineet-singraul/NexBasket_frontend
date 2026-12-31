import { useCallback, useEffect, useState } from 'react'
import axios from 'axios'
import { Box, Button, CircularProgress, Typography } from '@mui/material'
import RefreshRoundedIcon from '@mui/icons-material/RefreshRounded'
import type { SignInUser } from '../../auth/types/auth.types'
import { getAuthSession } from '../../utils/authStorage'

interface HealthCheckProps {
  children: React.ReactNode
}

type HealthStatus = 'checking' | 'healthy' | 'offline' | 'server-error'

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  (import.meta.env.PROD
    ? 'https://nexbasket-backend.onrender.com/api'
    : 'http://localhost:8000/api')

const HEALTH_API = `${API_BASE_URL.replace(/\/+$/, '')}/health/health`
const HEALTH_CACHE_KEY = 'nexbasket-health-healthy'
const HEALTH_CACHE_TTL_MS = 5 * 60 * 1000

type RoleConfig = {
  label: string
  image: string
  background: string
  description: string
  primaryLabel: string
  secondaryLabel: string
  secondaryPath: string
}

const roleConfigs: Record<string, RoleConfig> = {
  admin: {
    label: 'Admin',
    image: '/health/admin-desktop.png',
    background: '#eef3ff',
    description:
      "The dashboard didn't load. Reload it, then check that your last change was saved.",
    primaryLabel: 'Reload dashboard',
    secondaryLabel: 'Go to orders',
    secondaryPath: '/admin/OwnerDetails',
  },
  delivery: {
    label: 'Delivery partner',
    image: '/health/delivery-desktop.png',
    background: '#ffdf81',
    description: 'Your deliveries didn’t load. Check your internet connection, then try again.',
    primaryLabel: 'Reload deliveries',
    secondaryLabel: 'Call support',
    secondaryPath: 'tel:+919999999999',
  },
  delivery_boy: {
    label: 'Delivery partner',
    image: '/health/delivery-desktop.png',
    background: '#ffdf81',
    description: 'Your deliveries didn’t load. Check your internet connection, then try again.',
    primaryLabel: 'Reload deliveries',
    secondaryLabel: 'Call support',
    secondaryPath: 'tel:+919999999999',
  },
  owner: {
    label: 'Owner',
    image: '/health/owner-desktop.png',
    background: '#ffd8c9',
    description: 'Your store report didn’t load. Reload it, or go back to the store overview.',
    primaryLabel: 'Reload report',
    secondaryLabel: 'Store overview',
    secondaryPath: '/owner/dashboard',
  },
  user: {
    label: 'Customer',
    image: '/health/user-desktop.png',
    background: '#dff5ee',
    description: 'This page didn’t load. If you were paying, check My orders before you pay again.',
    primaryLabel: 'Try again',
    secondaryLabel: 'My orders',
    secondaryPath: '/account/user-profile',
  },
}

const normalizeRole = (role?: string) => {
  const normalizedRole = role?.trim().toLowerCase() ?? 'user'
  return normalizedRole === 'delivery-boy' ? 'delivery_boy' : normalizedRole
}

const HealthCheck = ({ children }: HealthCheckProps) => {
  const [status, setStatus] = useState<HealthStatus>(() => {
    const checkedAt = Number(window.sessionStorage.getItem(HEALTH_CACHE_KEY))
    return Number.isFinite(checkedAt) && Date.now() - checkedAt < HEALTH_CACHE_TTL_MS
      ? 'healthy'
      : 'checking'
  })
  const [databaseConnected, setDatabaseConnected] = useState(false)
  const session = getAuthSession<SignInUser>()
  const role = normalizeRole(session?.user?.role)
  const roleConfig = roleConfigs[role] ?? roleConfigs.user

  const checkHealth = useCallback(async () => {
    if (!navigator.onLine) {
      setStatus('offline')
      setDatabaseConnected(false)
      return
    }

    setStatus('checking')

    for (let attempt = 0; attempt < 2; attempt += 1) {
      try {
        const response = await axios.get(HEALTH_API, {
          headers: { Accept: 'application/json' },
          timeout: 30000,
          withCredentials: true,
        })

        const isDatabaseConnected = response.data?.database?.connected === true
        const isHealthy =
          response.status === 200 && response.data?.success === true && isDatabaseConnected

        setDatabaseConnected(isDatabaseConnected)
        if (isHealthy) {
          window.sessionStorage.setItem(HEALTH_CACHE_KEY, String(Date.now()))
          setStatus('healthy')
        } else {
          setStatus(attempt === 0 ? 'checking' : 'server-error')
        }
        if (isHealthy || attempt === 1) return
      } catch {
        if (attempt === 1) {
          setDatabaseConnected(false)
          setStatus(navigator.onLine ? 'server-error' : 'offline')
          return
        }
      }

      await new Promise((resolve) => window.setTimeout(resolve, 1500))
    }
  }, [])

  useEffect(() => {
    const initialCheckTimer = window.setTimeout(checkHealth, 0)
    const handleOnline = () => checkHealth()
    const handleOffline = () => setStatus('offline')

    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)

    return () => {
      window.clearTimeout(initialCheckTimer)
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [checkHealth])

  if (status === 'healthy' || status === 'checking') {
    return <>{children}</>
  }

  const isChecking = false
  const description =
    status === 'offline'
      ? role === 'owner'
        ? 'Your store report can’t load while the internet is offline. Reconnect, then try again.'
        : role === 'delivery' || role === 'delivery_boy'
          ? 'Check your internet connection before retrying your deliveries.'
          : role === 'admin'
            ? 'The dashboard can’t load while the internet is offline. Reconnect, then try again.'
            : 'Check your internet connection, then try again.'
      : roleConfig.description

  const handleSecondaryAction = () => {
    if (roleConfig.secondaryPath.startsWith('tel:')) {
      window.location.href = roleConfig.secondaryPath
      return
    }
    window.location.assign(roleConfig.secondaryPath)
  }

  return (
    <Box
      sx={{
        minHeight: '100vh',
        bgcolor: roleConfig.background,
        display: 'flex',
        alignItems: 'center',
        px: { xs: 3, sm: 5, md: 8 },
        py: { xs: 4, md: 3 },
        boxSizing: 'border-box',
      }}
    >
      <Box
        sx={{
          width: '100%',
          maxWidth: 1240,
          mx: 'auto',
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 1fr) minmax(380px, 1fr)' },
          alignItems: 'center',
          gap: { xs: 3, md: 5 },
        }}
      >
        <Box sx={{ minWidth: 0 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: { xs: 5, md: 8 } }}>
            <Typography
              sx={{
                fontWeight: 900,
                fontSize: { xs: 18, sm: 20 },
                color: '#42105a',
                lineHeight: 1,
              }}
            >
              YourStore
            </Typography>
            <Typography
              component="span"
              sx={{
                px: 1.25,
                py: 0.75,
                borderRadius: 1.5,
                bgcolor: '#fff',
                color: '#42105a',
                fontSize: { xs: 12, sm: 14 },
                fontWeight: 800,
              }}
            >
              {roleConfig.label}
            </Typography>
          </Box>

          <Typography
            component="h1"
            sx={{
              maxWidth: 520,
              mb: 2,
              color: '#42105a',
              fontSize: { xs: 44, sm: 58, md: 72, lg: 82 },
              lineHeight: 0.95,
              letterSpacing: '-0.055em',
              fontWeight: 950,
            }}
          >
            Something
            <br />
            went wrong
          </Typography>

          <Typography
            sx={{
              maxWidth: 520,
              mb: { xs: 3, md: 4 },
              color: '#42105a',
              fontSize: { xs: 15, sm: 17, md: 18 },
              lineHeight: 1.55,
            }}
          >
            {description}
          </Typography>

          <Box
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              gap: 1.5,
              width: { xs: '100%', sm: 'auto' },
            }}
          >
            <Button
              variant="contained"
              disabled={isChecking}
              startIcon={
                isChecking ? <CircularProgress size={18} color="inherit" /> : <RefreshRoundedIcon />
              }
              onClick={checkHealth}
              sx={{
                minHeight: 52,
                px: 3,
                borderRadius: 999,
                bgcolor: '#42105a',
                color: '#fff',
                textTransform: 'none',
                fontWeight: 800,
                boxShadow: 'none',
                '&:hover': { bgcolor: '#341047', boxShadow: 'none' },
              }}
            >
              {isChecking ? 'Checking...' : roleConfig.primaryLabel}
            </Button>

            <Button
              variant="outlined"
              onClick={handleSecondaryAction}
              disabled={isChecking}
              sx={{
                minHeight: 52,
                px: 3,
                borderRadius: 999,
                borderWidth: 2,
                borderColor: '#42105a',
                color: '#42105a',
                textTransform: 'none',
                fontWeight: 800,
                '&:hover': {
                  borderWidth: 2,
                  borderColor: '#42105a',
                  bgcolor: 'rgba(66,16,90,0.04)',
                },
              }}
            >
              {roleConfig.secondaryLabel}
            </Button>
          </Box>

          {databaseConnected && status === 'server-error' && (
            <Typography sx={{ mt: 2, color: '#42105a', fontSize: 12, display: 'none' }}>
              Database connected
            </Typography>
          )}
        </Box>

        <Box
          component="img"
          src={roleConfig.image}
          alt={`${roleConfig.label} connection illustration`}
          sx={{
            width: '100%',
            maxHeight: { xs: 310, sm: 420, md: 620 },
            objectFit: 'contain',
            objectPosition: 'center',
            display: 'block',
          }}
        />
      </Box>
    </Box>
  )
}

export default HealthCheck
