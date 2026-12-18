import { Stack, Switch, Typography, Box } from '@mui/material';
import { ReactNode } from 'react';
import { useUser } from '../../context/useUser';
import { useTranslation } from 'react-i18next';

type ProfileVisibilitySettingProps = {
  value: boolean;
  onChange: (value: boolean) => void;
};

export function ProfileVisibilitySetting({
  value,
  onChange,
}: ProfileVisibilitySettingProps): ReactNode {
  const { t } = useTranslation();
  const { updatingProfileVisibility } = useUser();

  return (
    <Box>
      <Stack
        direction='row'
        alignItems='center'
        justifyContent='space-between'
        spacing={2}
      >
        <Box>
          <Typography variant='body1' fontWeight={600}>
            {t('settings.profile.publicOption')}
          </Typography>
          <Typography variant='body2' color='text.secondary'>
            {value
              ? t('settings.profile.public')
              : t('settings.profile.private')}
          </Typography>
        </Box>

        <Switch
          checked={value}
          disabled={updatingProfileVisibility}
          onChange={(e) => {
            onChange(e.target.checked);
          }}
          color='primary'
        />
      </Stack>

      <Typography
        variant='caption'
        color='text.secondary'
        sx={{ mt: 1, display: 'block' }}
      >
        {t('settings.profile.publicHint')}
      </Typography>
    </Box>
  );
}
