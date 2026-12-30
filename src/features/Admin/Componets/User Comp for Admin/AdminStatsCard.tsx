import { Box, Paper, Typography, Skeleton } from '@mui/material'

import GroupIcon from '@mui/icons-material/Group'
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart'
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet'
import PaymentsIcon from '@mui/icons-material/Payments'
import TrendingUpIcon from '@mui/icons-material/TrendingUp'

import { SparkLineChart } from '@mui/x-charts/SparkLineChart'

import style from '../../../../styles/Admin style/User.module.css'

import type { AdminStatsCardProps } from '../../types/users.types.ts'

// Static Stats Data
const statsData = [
  {
    id: 2,
    title: 'Total Orders',
    value: '8,340',
    growth: '+18.7%',
    icon: <ShoppingCartIcon />,
    color: '#16a34a',
    bgColor: '#e4f7eb',
    chart: [3, 5, 4, 8, 7, 11, 9, 14, 13, 18],
  },
  {
    id: 3,
    title: 'Total Revenue',
    value: '₹4,85,230',
    growth: '+20.1%',
    icon: <AccountBalanceWalletIcon />,
    color: '#9333ea',
    bgColor: '#f1e7ff',
    chart: [2, 3, 6, 5, 9, 11, 10, 14, 16, 19],
  },
  {
    id: 4,
    title: 'Total Payments',
    value: '₹62,450',
    growth: '+5.3%',
    icon: <PaymentsIcon />,
    color: '#f97316',
    bgColor: '#ffeadb',
    chart: [2, 5, 4, 7, 6, 9, 11, 10, 13, 15],
  },
]

// Total Users Skeleton
const UserStatsSkeleton = () => {
  return (
    <Paper elevation={0} className={style.stats_card}>
      {/* Title */}
      <Skeleton variant="text" width="35%" height={25} sx={{ mb: 1 }} />

      {/* Icon + Chart */}
      <Box className={style.stats_top}>
        <Skeleton
          variant="rounded"
          width={47}
          height={47}
          sx={{
            borderRadius: 3,
            flexShrink: 0,
          }}
        />

        <Box className={style.card_chart}>
          <Skeleton
            variant="rounded"
            width="100%"
            height={55}
            sx={{
              transform: 'none',
              borderRadius: 2,
            }}
          />
        </Box>
      </Box>

      {/* Value + Growth */}
      <Box className={style.card_content}>
        <Skeleton variant="text" width="45%" height={35} />

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Skeleton variant="text" width={45} height={20} />
          <Skeleton variant="text" width={85} height={20} />
        </Box>
      </Box>
    </Paper>
  )
}

// Reusable Stats Card
const StatsCard = ({ item }: { item: (typeof statsData)[number] }) => {
  return (
    <Paper elevation={0} className={style.stats_card}>
      <Typography className={style.card_title}>{item.title}</Typography>

      <Box className={style.stats_top}>
        <Box
          className={style.card_icon}
          sx={{
            backgroundColor: item.bgColor,
            color: item.color,
          }}
        >
          {item.icon}
        </Box>

        <Box className={style.card_chart}>
          <SparkLineChart
            data={item.chart}
            height={65}
            curve="natural"
            color={item.color}
            area
            showHighlight={false}
            showTooltip={false}
          />
        </Box>
      </Box>

      <Box className={style.card_content}>
        <Typography className={style.card_value}>{item.value}</Typography>

        <Box className={style.card_growth}>
          <TrendingUpIcon />

          <Typography className={style.growth_value}>{item.growth}</Typography>

          <Typography className={style.last_month}>vs last month</Typography>
        </Box>
      </Box>
    </Paper>
  )
}

// Main Component
const AdminStatsCard = ({
  userCount,
  userGrowthChart = [],
  loading = false,
}: AdminStatsCardProps) => {
  const safeUserCount = typeof userCount === 'number' ? userCount : 0
  const safeUserGrowthChart = Array.isArray(userGrowthChart) ? userGrowthChart : []

  const userStatsCard = {
    id: 1,
    title: 'Total Users',
    value: safeUserCount.toLocaleString('en-IN'),
    growth: '+12.5%',
    icon: <GroupIcon />,
    color: '#1683f8',
    bgColor: '#e5f1ff',
    chart: safeUserGrowthChart,
  }

  return (
    <Box className={style.status_card_admin}>
      {/* Total Users - API Based */}
      {loading ? (
        <UserStatsSkeleton />
      ) : (
        <Paper elevation={0} className={style.stats_card}>
          <Typography className={style.card_title}>{userStatsCard.title}</Typography>

          <Box className={style.stats_top}>
            <Box
              className={style.card_icon}
              sx={{
                backgroundColor: userStatsCard.bgColor,
                color: userStatsCard.color,
              }}
            >
              {userStatsCard.icon}
            </Box>

            <Box className={style.card_chart}>
              <SparkLineChart
                data={userStatsCard.chart}
                height={65}
                curve="natural"
                color={userStatsCard.color}
                area
                showHighlight={false}
                showTooltip={false}
              />
            </Box>
          </Box>

          <Box className={style.card_content}>
            <Typography className={style.card_value}>{userStatsCard.value}</Typography>

            <Box className={style.card_growth}>
              <TrendingUpIcon />

              <Typography className={style.growth_value}>{userStatsCard.growth}</Typography>

              <Typography className={style.last_month}>vs last month</Typography>
            </Box>
          </Box>
        </Paper>
      )}

      {/* Static Cards */}
      {statsData.map((item) => (
        <StatsCard key={item.id} item={item} />
      ))}
    </Box>
  )
}

export default AdminStatsCard
