import {
  Avatar,
  Box,
  IconButton,
  Menu,
  MenuItem,
  Stack,
  Typography,
} from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { ReactNode, useState } from 'react';
import { useUser } from '../context/useUser';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthProvider';
import { useTranslation } from 'react-i18next';

export default function SidebarFooterAccount(): ReactNode {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { logout } = useAuth();
  const { user, reload } = useUser();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [loggingOut, setLoggingOut] = useState(false);

  if (!user) return null;

  const open = Boolean(anchorEl);

  const handleLogout = (): void => {
    if (loggingOut) return;

    setLoggingOut(true);

    void logout()
      .then(() => reload())
      .finally(() => {
        setLoggingOut(false);
        void navigate('/login');
      });
  };

  return (
    <Box sx={{ p: 2, borderTop: '1px solid', borderColor: 'divider' }}>
      <Stack direction='row' alignItems='center' spacing={1}>
        <Avatar>{user.name.charAt(0).toUpperCase() || '?'}</Avatar>

        <Box sx={{ flexGrow: 1, overflow: 'hidden' }}>
          <Typography variant='body2' noWrap>
            {user.name}
          </Typography>
          <Typography variant='caption' color='text.secondary' noWrap>
            {user.email}
          </Typography>
        </Box>

        <IconButton
          size='small'
          onClick={(e) => {
            setAnchorEl(e.currentTarget);
          }}
        >
          <MoreVertIcon fontSize='small' />
        </IconButton>
        <Menu
          anchorEl={anchorEl}
          open={open}
          onClose={() => {
            setAnchorEl(null);
          }}
        >
          <MenuItem disabled={loggingOut} onClick={handleLogout}>
            {t('logout')}
          </MenuItem>
        </Menu>
      </Stack>
    </Box>
  );
}
