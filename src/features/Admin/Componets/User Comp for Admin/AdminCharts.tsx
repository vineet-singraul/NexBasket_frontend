import { Box, Paper, Typography } from '@mui/material'
import style from '../../../../styles/Admin style/User.module.css'
import ShoppingCartCheckoutIcon from '@mui/icons-material/ShoppingCartCheckout'
import { SparkLineChart } from '@mui/x-charts/SparkLineChart'

const AdminCharts = () => {
  return (
    <>
      <Box className={style.grid}>
        <Paper className={style.AdminChartsPapper} elevation={0}>
          <Box className={style.box_flex}>
            <Box>
              <Typography variant="caption" className={style.Admin_Status_title}>
                Cart
              </Typography>
              <Typography variant="h5" className={style.Admin_Status_value}>
                210
              </Typography>
            </Box>

            <Box className={style.icon_box}>
              <ShoppingCartCheckoutIcon />
            </Box>
          </Box>

          <Box className={style.card_chart}>
            <SparkLineChart
              data={[12, 18, 15, 25, 22, 30, 28, 38, 35, 45, 42, 55]}
              height={60}
              curve="natural"
              area
              color="#00796b"
            />
          </Box>
        </Paper>

        <Paper className={style.AdminChartsPapper} elevation={0}>
          <Box className={style.box_flex}>
            <Box>
              <Typography variant="caption" className={style.Admin_Status_title}>
                Cart
              </Typography>
              <Typography variant="h5" className={style.Admin_Status_value}>
                210
              </Typography>
            </Box>

            <Box className={style.icon_box}>
              <ShoppingCartCheckoutIcon />
            </Box>
          </Box>

          <Box className={style.card_chart}>
            <SparkLineChart
              data={[12, 18, 15, 25, 22, 30, 28, 38, 35, 45, 42, 55]}
              height={60}
              curve="natural"
              area
              color="#00796b"
            />
          </Box>
        </Paper>

        <Paper className={style.AdminChartsPapper} elevation={0}>
          <Box className={style.box_flex}>
            <Box>
              <Typography variant="caption" className={style.Admin_Status_title}>
                Cart
              </Typography>
              <Typography variant="h5" className={style.Admin_Status_value}>
                210
              </Typography>
            </Box>

            <Box className={style.icon_box}>
              <ShoppingCartCheckoutIcon />
            </Box>
          </Box>

          <Box className={style.card_chart}>
            <SparkLineChart
              data={[12, 18, 15, 25, 22, 30, 28, 38, 35, 45, 42, 55]}
              height={60}
              curve="natural"
              area
              color="#00796b"
            />
          </Box>
        </Paper>
      </Box>
    </>
  )
}

export default AdminCharts
