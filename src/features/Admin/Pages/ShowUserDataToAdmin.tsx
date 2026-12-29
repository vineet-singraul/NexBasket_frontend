import { Box } from '@mui/material'

import UserlistPage from '../Componets/User Comp for Admin/UserlistPage'
import React, { useEffect, useState } from 'react'
import type { Pagination, User } from '../types/users.types.ts'
import { type NotificationInterfacce } from '../../../auth/types/auth.types.ts'
import { ADMIN_API } from '../../../api/endpoints.ts'
import { apiGet } from '../../../api/userApi.ts'
import AdminStatsCard from '../Componets/User Comp for Admin/AdminStatsCard.tsx'
import style from '../../../styles/Admin style/User.module.css'
import AdminChartsStatus from '../Componets/User Comp for Admin/AdminChartsStatus.tsx'
import AdminCharts from '../Componets/User Comp for Admin/AdminCharts.tsx'

const ShowUserDataToAdmin = () => {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState<boolean | false>(false)
  const [notification, setNotification] = useState<NotificationInterfacce | null>(null)
  const [pagination, setPagination] = useState<Pagination>()
  const [page, setPage] = useState<number>(1)

  // API 3 : ADMIN DASHBOARD PAGE SHOW ALL CARD ITEMS OF USERS :
  const [wishListCount, setWishListCount] = useState<number>(0)
  const [cartCount, setCartCount] = useState<number>(0)
  const [wishlistGrowingChart, setwishlistGrowingChart] = useState<number[]>([])
  const [cartGrowingChart, setCartGrowingChart] = useState<number[]>([])

  // FFATCH ALL USER LIST FOR SHOWING ADMIN :
  useEffect(() => {
    const FEATCH_ALL_USER_LIST = async () => {
      try {
        const response = await apiGet<{ users: User[]; pagination: Pagination }>(
          `${ADMIN_API.LIST_OF_ALL_USER_FOR_ADMIN}?page=${page}$limit=10`,
        )
        setUsers(response.users)
        setPagination(response.pagination)
      } catch (error) {
        setNotification({
          open: true,
          message: error instanceof Error ? error.message : 'some thing went wrong',
          severity: 'error',
        })
      }
    }
    FEATCH_ALL_USER_LIST()
  }, [page])

  // FATCH ALL CART COUNT AND ITEM OF USER TO ADMIN :
  useEffect(() => {
    const FEATCH_USER_CARDS_LIST_DETILS_FROADMIN = async () => {
      try {
        const response = await apiGet<{
          success?: boolean
          wishlistCount?: number
          wishlistGrowingChart?: number[]
          cartCount: number
          cartGrowingChart?: number[]
          growingChartWishList?: number[]
          growingChartWishlist?: number[]
          growingChartOfCarts?: number[]
          wishListCount?: number
        }>(ADMIN_API.GROWING_USER_CART_API)

        if (response && response.success) {
          setWishListCount(response.wishListCount ?? response.wishlistCount ?? 0)
          setCartCount(response.cartCount)
          setCartGrowingChart(
            response.cartGrowingChart ?? response.growingChartOfCarts ?? [],
          )
          setwishlistGrowingChart(
            response.wishlistGrowingChart ??
              response.growingChartWishList ??
              response.growingChartWishlist ??
              [],
          )
        }
      } catch (error) {
        console.log('<----------->', error)
      }
    }

    FEATCH_USER_CARDS_LIST_DETILS_FROADMIN()
  }, [])

  return (
    <Box className={style.Admin_User_page}>
      <AdminStatsCard />
      <Box
        className={`${style.Admin_User_section_2}`}
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: 'minmax(0, 1fr)',
            md: 'minmax(0, 3fr) minmax(0, 2fr)',
          },
          width: '100%',
          minWidth: 0,
          gap: { xs: '10px', md: '12px' },
          margin: { xs: 0, md: '5px' },
          padding: { xs: 0, md: '5px' },
          boxSizing: 'border-box',
        }}
      >
        <Box className={`${style.Admin_User_List_Box}`} sx={{ width: '100%', minWidth: 0 }}>
          <UserlistPage
            users={users}
            page={page}
            pagination={pagination ?? null}
            setPage={setPage}
          />
        </Box>
        <Box className={`${style.Admin_User_Analysis_Charts}`} sx={{ width: '100%', minWidth: 0 }}>
          <AdminChartsStatus />
        </Box>
      </Box>
      <Box>
        <AdminCharts
          cartCount={cartCount}
          wishListCount={wishListCount}
          cartGrowingChart={cartGrowingChart}
          wishlistGrowingChart={wishlistGrowingChart}
        />
      </Box>
    </Box>
  )
}

export default ShowUserDataToAdmin
