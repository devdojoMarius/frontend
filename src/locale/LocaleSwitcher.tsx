import { ReactNode, useState, MouseEvent } from 'react';
import { useTranslation } from 'react-i18next';
import Button from '@mui/material/Button';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import LanguageIcon from '@mui/icons-material/Language';
import Tooltip from '@mui/material/Tooltip';
import CheckIcon from '@mui/icons-material/Check';
import { SnackbarBox, useSnackbar } from '../components/Snackbar';
import { Box, ListItemIcon, ListItemText } from '@mui/material';
import ReactCountryFlag from 'react-country-flag';

export default function LocaleSwitcher(): ReactNode {
  const { t, i18n } = useTranslation('LocaleSwitcher');
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const { addSnackbar } = useSnackbar();

  const languages = [
    { code: 'en', name: 'English', countryCode: 'GB' },
    { code: 'de', name: 'Deutsch', countryCode: 'DE' },
  ];
  const handleClick = (event: MouseEvent<HTMLButtonElement>): void => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = (): void => {
    setAnchorEl(null);
  };

  const handleChangeLanguage = (lng: string): void => {
    i18n
      .changeLanguage(lng)
      .then(() => {
        addSnackbar(
          <SnackbarBox severity='success'>
            {t('LocaleSwitcher.success')}
          </SnackbarBox>,
        );
      })
      .catch(() => {
        addSnackbar(
          <SnackbarBox severity='error'>
            {t('LocaleSwitcher.error')}
          </SnackbarBox>,
        );
      });
    handleClose();
  };

  return (
    <>
      <Tooltip title={t('changeLanguage', 'Change language')}>
        <Button
          color='inherit'
          onClick={handleClick}
          startIcon={<LanguageIcon />}
          aria-controls={open ? 'language-menu' : undefined}
          aria-haspopup='true'
          aria-expanded={open ? 'true' : undefined}
        >
          {t('navigation.language')}
        </Button>
      </Tooltip>
      <Menu
        id='language-menu'
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
      >
        <Box
          sx={{
            padding: '8px',
            minWidth: '320px',
            display: 'flex',
            flexDirection: 'column',
            gap: '4px',
          }}
        >
          {languages.map((language) => (
            <MenuItem
              key={language.code}
              onClick={() => {
                handleChangeLanguage(language.code);
              }}
              selected={i18n.language === language.code}
            >
              <ListItemIcon sx={{ minWidth: 32 }}>
                <ReactCountryFlag
                  countryCode={language.countryCode}
                  svg
                  style={{
                    width: '1.5em',
                    height: '1.5em',
                    borderRadius: '2px',
                  }}
                />
              </ListItemIcon>
              <ListItemText>{language.name}</ListItemText>
              {i18n.language === language.code && (
                <CheckIcon fontSize='small' color='primary' />
              )}
            </MenuItem>
          ))}
        </Box>
      </Menu>
    </>
  );
}
