import { Box, Paper, Typography } from '@mui/material'
import style from '../../../../styles/Admin style/User.module.css'
import ShoppingCartCheckoutIcon from '@mui/icons-material/ShoppingCartCheckout'
import FavoriteIcon from '@mui/icons-material/Favorite'
import { SparkLineChart } from '@mui/x-charts/SparkLineChart'
import type { AdminCartWishlistChartsProps } from '../../types/users.types.ts'
import Skeleton from '@mui/material/Skeleton'
import Stack from '@mui/material/Stack'

const AdminCharts = ({
  cartCount,
  wishListCount,
  cartGrowingChart,
  wishlistGrowingChart,
  loadding,
}: AdminCartWishlistChartsProps) => {
  return (
    <>
      {loadding ? (
        <Skeleton variant="rectangular" width="100%" height={120} />
      ) : (
        <>
          <Box className={style.grid}>
            <Paper className={style.AdminChartsPapper} elevation={0}>
              <Box className={style.box_flex}>
                <Box>
                  <Typography variant="caption" className={style.Admin_Status_title}>
                    Cart
                  </Typography>
                  <Typography variant="h5" className={style.Admin_Status_value}>
                    {cartCount}
                  </Typography>
                </Box>

                <Box className={style.icon_box}>
                  <ShoppingCartCheckoutIcon />
                </Box>
              </Box>

              <Box className={style.card_chart}>
                <SparkLineChart
                  data={cartGrowingChart}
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
                    Wishlist
                  </Typography>
                  <Typography variant="h5" className={style.Admin_Status_value}>
                    {wishListCount}
                  </Typography>
                </Box>

                <Box className={style.icon_box}>
                  <FavoriteIcon />
                </Box>
              </Box>

              <Box className={style.card_chart}>
                <SparkLineChart
                  data={wishlistGrowingChart}
                  height={60}
                  curve="natural"
                  area
                  color="#00796b"
                />
              </Box>
            </Paper>
          </Box>
        </>
      )}
    </>
  )
}

export default AdminCharts
