import { useCallback, useEffect, useState, type ReactNode } from 'react'
import { useDispatch } from 'react-redux'
import axios from 'axios'
import { Dialog, Box, Typography, Button, CircularProgress } from '@mui/material'
import LocationOnIcon from '@mui/icons-material/LocationOn'
import { setCity, setPinCode } from '../redux/slice/userSlice'
import { getAuthSession } from '../utils/authStorage'
import type { SignInUser } from '../auth/types/auth.types'

type LocationStatus =
  | 'checking'
  | 'prompt'
  | 'requesting'
  | 'granted'
  | 'denied'
  | 'unsupported'

const LocationGate = ({ children }: { children: ReactNode }) => {
  const dispatch = useDispatch()
  const session = getAuthSession<SignInUser>()
  const role = session?.user?.role?.trim().toLowerCase()
  const isCustomer = !role || role === 'user'

  const [status, setStatus] = useState<LocationStatus>(() => {
    if (!isCustomer) return 'granted'
    return 'geolocation' in navigator ? 'checking' : 'unsupported'
  })
  const [errorMessage, setErrorMessage] = useState('')

  const fetchLocation = useCallback(
    (showRequesting = false) => {
      if (!isCustomer || !('geolocation' in navigator)) return

      if (showRequesting) setStatus('requesting')

      navigator.geolocation.getCurrentPosition(
        async (position) => {
          setStatus('granted')

          try {
            const { latitude, longitude } = position.coords
            const response = await axios.get(
              `https://api.geoapify.com/v1/geocode/reverse?lat=${latitude}&lon=${longitude}&format=json&apiKey=${import.meta.env.VITE_GEOAPI}`,
            )

            const city = response.data?.results?.[0]?.city
            const postcode = response.data?.results?.[0]?.postcode
            if (city || postcode) {
              dispatch(setCity({ city }))
              dispatch(setPinCode({ postcode }))
            }
          } catch {
            // Coordinates are enough to close the gate. Address lookup can be retried separately.
          }
        },
        (error) => {
          setErrorMessage(
            error.code === error.PERMISSION_DENIED
              ? 'Location permission is off. Please allow location access from your browser/site settings, then try again.'
              : 'We could not fetch your location. Please turn on device location and try again.',
          )
          setStatus('denied')
        },
        { enableHighAccuracy: false, timeout: 20000, maximumAge: 10 * 60 * 1000 },
      )
    },
    [dispatch, isCustomer],
  )

  useEffect(() => {
    if (!isCustomer) {
      setStatus('granted')
      return
    }

    if (!('geolocation' in navigator)) {
      setStatus('unsupported')
      return
    }

    let permission: PermissionStatus | null = null

    const checkPermission = async () => {
      try {
        if (!navigator.permissions) {
          setStatus('prompt')
          return
        }

        permission = await navigator.permissions.query({ name: 'geolocation' })

        const applyPermissionState = () => {
          if (!permission) return

          if (permission.state === 'granted') {
            fetchLocation(true)
          } else {
            // Ask the Geolocation API directly as well. Browsers and OSes can
            // report stale permission states, and this lets a newly granted
            // permission take effect immediately without requiring a reload.
            fetchLocation(true)
          }
        }

        applyPermissionState()
        permission.onchange = applyPermissionState
      } catch {
        setStatus('prompt')
      }
    }

    void checkPermission()

    const refreshPermission = () => {
      void checkPermission()
    }

    window.addEventListener('focus', refreshPermission)
    document.addEventListener('visibilitychange', refreshPermission)

    return () => {
      window.removeEventListener('focus', refreshPermission)
      document.removeEventListener('visibilitychange', refreshPermission)
      if (permission) permission.onchange = null
    }
  }, [fetchLocation, isCustomer])

  if (!isCustomer) {
    return <>{children}</>
  }

  return (
    <>
      {children}

      <Dialog
        open={status === 'prompt' || status === 'requesting' || status === 'denied' || status === 'unsupported'}
        maxWidth="xs"
        fullWidth
        sx={{
          '& .MuiDialog-paper': {
            background: 'linear-gradient(135deg, #0A1A2B 0%, #14283d 100%)',
            borderRadius: '16px',
            padding: '28px 24px',
            textAlign: 'center',
            margin: '16px',
          },
        }}
      >
        <Box
          sx={{
            width: 64,
            height: 64,
            borderRadius: '50%',
            background: 'rgba(252, 207, 143, 0.12)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 16px',
          }}
        >
          <LocationOnIcon sx={{ fontSize: 34, color: '#FCCF8F' }} />
        </Box>

        <Typography sx={{ color: '#ffffff', fontWeight: 800, fontSize: 18, mb: 1 }}>
          Enable Location Access
        </Typography>

        <Typography sx={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: 14, mb: 3, lineHeight: 1.5 }}>
          NexBasket needs your approximate location to show delivery availability, nearby stores
          and pricing for your area.
        </Typography>

        {(status === 'denied' || status === 'prompt') && (
          <Typography sx={{ color: status === 'denied' ? '#ff8080' : 'rgba(255,255,255,0.7)', fontSize: 12.5, mb: 2 }}>
            {status === 'denied'
              ? errorMessage
              : 'Turn on location so we can show accurate delivery details for your area.'}
          </Typography>
        )}

        {status === 'unsupported' && (
          <Typography sx={{ color: '#ff8080', fontSize: 12.5, mb: 2 }}>
            Location access is not supported in this browser. Please switch to a supported
            browser to continue.
          </Typography>
        )}

        <Button
          onClick={() => fetchLocation(true)}
          disabled={status === 'requesting' || status === 'unsupported'}
          fullWidth
          sx={{
            background: 'linear-gradient(135deg, #FCCF8F 0%, #f5b563 100%)',
            color: '#0A1A2B',
            fontWeight: 700,
            textTransform: 'none',
            borderRadius: '10px',
            padding: '10px 0',
            fontSize: 14.5,
            '&:hover': { background: 'linear-gradient(135deg, #fad282 0%, #f5b563 100%)' },
            '&.Mui-disabled': { color: '#0A1A2B', opacity: 0.7 },
          }}
        >
          {status === 'requesting' ? (
            <CircularProgress size={18} sx={{ color: '#0A1A2B' }} />
          ) : status === 'denied' ? (
            'Try Again'
          ) : (
            'Allow Location'
          )}
        </Button>
      </Dialog>
    </>
  )
}

export default LocationGate
