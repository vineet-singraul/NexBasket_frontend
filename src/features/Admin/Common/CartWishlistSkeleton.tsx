
import { Box, Paper, Skeleton } from '@mui/material'

import style from '../../../../styles/Admin style/User.module.css'

const CartWishlistSkeleton = () => {
  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: {
          xs: '1fr',
          sm: '1fr 1fr',
        },
        gap: 2,
        width: '100%',
      }}
    >
      {[1, 2].map((item) => (
        <Paper
          key={item}
          elevation={0}
          sx={{
            width: '100%',
            height: 202,
            p: 2.5,
            border: '2px solid #d5dddd',
            borderRadius: 4,
            boxSizing: 'border-box',
            position: 'relative',
          }}
        >
          {/* Title + Icon */}
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <Box>
              {/* CART / WISHLIST */}
              <Skeleton
                variant="text"
                width={95}
                height={22}
              />

              {/* Count */}
              <Skeleton
                variant="text"
                width={35}
                height={38}
              />
            </Box>

            {/* Icon Skeleton */}
            <Skeleton
              variant="rounded"
              width={55}
              height={55}
              sx={{ borderRadius: 3 }}
            />
          </Box>

          {/* Bottom Chart Skeleton */}
          <Box
            sx={{
              position: 'absolute',
              bottom: 25,
              left: 24,
              right: 24,
              display: 'flex',
              alignItems: 'flex-end',
              height: 65,
              gap: 0.5,
            }}
          >
            {/* Dotted baseline */}
            <Skeleton
              variant="text"
              width="85%"
              height={12}
              sx={{ mb: 0.5 }}
            />

            {/* Chart ending */}
            <Skeleton
              variant="rounded"
              width="15%"
              height={60}
              sx={{
                transform: 'none',
                borderRadius: '50% 50% 0 0',
              }}
            />
          </Box>
        </Paper>
      ))}
    </Box>
  )
}

export default CartWishlistSkeleton
