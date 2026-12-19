import { Link, Outlet, useLocation } from 'react-router-dom'
import { Box, Breadcrumbs, Chip, Typography, useMediaQuery, useTheme } from '@mui/material'
import CalendarTodayOutlinedIcon from '@mui/icons-material/CalendarTodayOutlined'
import NavigateNextIcon from '@mui/icons-material/NavigateNext'
import AdminHeader from '../Common/AdminHeader'
import AdminBottomNav from '../Common/AdminBottomNav'
import { ADMIN_COLORS, ADMIN_NAV, findActiveNav, getAdminUser } from '../Common/adminNav'

const getGreeting = () => {
  const h = new Date().getHours()
  if (h < 12) return 'Good Morning'
  if (h < 17) return 'Good Afternoon'
  return 'Good Evening'
}

const AdminLayout = () => {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))
  const location = useLocation()
  const { name } = getAdminUser()

  const active = ADMIN_NAV[findActiveNav(location.pathname)]
  const today = new Date().toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: ADMIN_COLORS.bg, overflowX: 'hidden' }}>
      <AdminHeader />

      <Box
        component="main"
        sx={{
          maxWidth: 1240,
          mx: 'auto',
          px: { xs: 2, md: 3 },
          pt: { xs: 2, md: 3 },
          // Mobile pe bottom nav ke peeche content na chhupe
          pb: { xs: 'calc(96px + env(safe-area-inset-bottom))', md: 4 },
        }}
      >

        {/* ===== Page content ===== */}
        <Outlet />
      </Box>

      {isMobile && <AdminBottomNav />}
    </Box>
  )
}

export default AdminLayout
