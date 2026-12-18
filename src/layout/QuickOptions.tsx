import { ReactNode, useState, MouseEvent } from 'react';
import { useTranslation } from 'react-i18next';
import Button from '@mui/material/Button';
import Menu from '@mui/material/Menu';
import SettingsIcon from '@mui/icons-material/Settings';
import Tooltip from '@mui/material/Tooltip';
import AppearanceOptions from '../components/Settings/AppearanceOptions';
import { Box, Divider } from '@mui/material';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import { useNavigate } from 'react-router-dom';

export default function QuickOptions(): ReactNode {
  const { t } = useTranslation();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const navigate = useNavigate();

  const handleClick = (event: MouseEvent<HTMLButtonElement>): void => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = (): void => {
    setAnchorEl(null);
  };

  const goToSettings = (): void => {
    handleClose();
    void navigate('/settings');
  };

  return (
    <>
      <Tooltip title={t('changeLanguage', 'Change language')}>
        <Button
          color='inherit'
          onClick={handleClick}
          startIcon={<SettingsIcon />}
          aria-controls={open ? 'language-menu' : undefined}
          aria-haspopup='true'
          aria-expanded={open ? 'true' : undefined}
        >
          {t('navigation.quickSettings')}
        </Button>
      </Tooltip>

      <Menu
        id='language-menu'
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        slotProps={{
          paper: {
            sx: {
              padding: 0,
            },
          },
        }}
      >
        <Box sx={{ padding: '12px 16px', minWidth: '320px' }}>
          <AppearanceOptions />
        </Box>

        <Divider />

        <Button
          fullWidth
          sx={{
            justifyContent: 'space-between',
            padding: '10px 16px',
            borderRadius: 0,
            color: 'text.secondary',
            textTransform: 'none',
          }}
          onClick={goToSettings}
          endIcon={<ArrowForwardIosIcon sx={{ fontSize: 16 }} />}
        >
          {t('navigation.toSettings')}
        </Button>
      </Menu>
    </>
  );
}
