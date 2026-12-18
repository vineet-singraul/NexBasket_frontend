import { Box, Paper, Typography } from '@mui/material'

import GroupIcon from '@mui/icons-material/Group'
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart'
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet'
import PaymentsIcon from '@mui/icons-material/Payments'

import TrendingUpIcon from '@mui/icons-material/TrendingUp'

import { SparkLineChart } from '@mui/x-charts/SparkLineChart'

import style from '../../../../styles/Admin style/User.module.css'

const statsData = [
  {
    id: 1,
    title: 'Total Users',
    value: '12,239',
    growth: '+12.5%',
    icon: <GroupIcon />,
    color: '#1683f8',
    bgColor: '#e5f1ff',
    chart: [2, 4, 3, 7, 9, 8, 12, 14, 13, 17],
  },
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

const AdminStatsCard = () => {
  return (
    <Box className={style.status_card_admin}>
      {statsData.map((item) => (
        <Paper elevation={0} key={item.id} className={style.stats_card}>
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
      ))}
    </Box>
  )
}

export default AdminStatsCard
