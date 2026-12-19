import {
  Avatar,
  Box,
  Chip,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import PeopleAltOutlinedIcon from '@mui/icons-material/PeopleAltOutlined'
import PhoneIcon from '@mui/icons-material/Phone'
import EmailIcon from '@mui/icons-material/Email'
import type { UserlistPageProps } from '../../types/users.types.ts'
import styles from '../../../../styles/Admin style/Admin.module.css' // path apne folder ke hisaab se badlo
import { Pagination as MuiPagination, Stack } from '@mui/material'

const UserlistPage = ({ users, page, pagination, setPage }: UserlistPageProps) => {
  const limit = pagination?.limit ?? 10

  return (
    <Paper elevation={0} className={styles.card}>
      {/* Header */}
      <Box className={styles.header}>
        <Box>
          <Typography className={styles.title}>Registered Users</Typography>
        </Box>

        <Chip
          icon={<PeopleAltOutlinedIcon sx={{ width: '15px' }} />}
          label={`Total: ${pagination?.totalUsers ?? 0}`}
          color="primary"
          variant="outlined"
          className={styles.chipss}
        />
      </Box>

      {/* Empty state */}
      {users.length === 0 ? (
        <Box className={styles.emptyBox}>
          <PeopleAltOutlinedIcon sx={{ fontSize: 56, color: 'text.disabled' }} />
          <Typography color="text.secondary">No users found</Typography>
        </Box>
      ) : (
        <TableContainer className={styles.tableContainer}>
          <Table>
            <TableBody>
              {users.map((user) => (
                <TableRow key={user._id} hover className={styles.row}>
                  {/* Avatar + Name + Email */}
                  <TableCell>
                    <Box className={styles.userCell}>
                      <Avatar className={styles.avatar}>
                        {user.fullName.charAt(0).toUpperCase()}
                      </Avatar>
                      <Box>
                        <Typography className={styles.titleName}>{user.fullName}</Typography>
                        <Box className={styles.iconText}>
                          <Typography className={styles.emailTitkle}>{user.email}</Typography>
                        </Box>
                      </Box>
                    </Box>
                  </TableCell>

                  {/* Mobile */}
                  <TableCell sx={{ display: { xs: 'none', md: 'table-cell' } }}>
                    <Box className={styles.iconText}>
                      <PhoneIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
                      <Typography className={styles.mobileNum}>{user.mobile}</Typography>
                    </Box>
                  </TableCell>

                  {/* Role */}
                  <TableCell sx={{ display: { xs: 'none', sm: 'table-cell' } }}>
                    <Chip
                      label={user.role}
                      size="small"
                      color="info"
                      variant="outlined"
                      sx={{ textTransform: 'capitalize' }}
                    />
                  </TableCell>

                  {/* Verified */}
                  <TableCell align="center">
                    <Chip
                      icon={<CheckCircleIcon />}
                      label={user.isVerified ? 'Verified' : 'Pending'}
                      size="small"
                      color={user.isVerified ? 'success' : 'warning'}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
      {pagination && (
        <Stack className={styles.paginationStack}>
          <MuiPagination
            count={pagination.totalPages}
            className={styles.pagination}
            page={page}
            onChange={(_, value) => setPage(value)}
            color="primary"
            shape="rounded"
            showFirstButton
            showLastButton
          />
        </Stack>
      )}
    </Paper>
  )
}

export default UserlistPage

// dsfjhsd fdsfjhsdf dsfusdfusdf
