import { Box, FormControl, InputLabel, MenuItem, Select } from '@mui/material';
import {
  FontFamily,
  FontSize,
  ThemeMode,
  CodeTheme,
  useTheme,
} from '../../context/ThemeContext';
import { ChangeEvent } from 'react';

const AppearanceOptions: React.FC = () => {
  const {
    mode,
    setMode,
    fontSize,
    setFontSize,
    fontFamily,
    setFontFamily,
    codeTheme,
    setCodeTheme,
  } = useTheme();

  const options = [
    {
      label: 'Mode',
      value: mode,
      onChange: (v: unknown): void => {
        setMode(v as ThemeMode);
      },
      items: ['light', 'dark', 'system'],
    },
    {
      label: 'Text Size',
      value: fontSize,
      onChange: (v: unknown): void => {
        setFontSize(v as FontSize);
      },
      items: ['small', 'medium', 'large'],
    },
    {
      label: 'Font Family',
      value: fontFamily,
      onChange: (v: unknown): void => {
        setFontFamily(v as FontFamily);
      },
      items: ['Arial', 'Times New Roman', 'Courier New'],
    },
    {
      label: 'Code Theme',
      value: codeTheme,
      onChange: (v: unknown): void => {
        setCodeTheme(v as CodeTheme);
      },
      items: [
        'monokai',
        'dracula',
        'github_dark',
        'twilight',
        'tomorrow_night',
        'github',
        'chrome',
        'xcode',
      ],
    },
  ];

  return (
    <Box display='flex' flexDirection='column' gap={3} maxWidth={300}>
      {options.map((opt) => (
        <FormControl key={opt.label} fullWidth size='small'>
          <InputLabel>{opt.label}</InputLabel>
          <Select
            label={opt.label}
            value={opt.value}
            onChange={(e: ChangeEvent<{ value: unknown }>) => {
              opt.onChange(e.target.value);
            }}
          >
            {opt.items.map((item) => (
              <MenuItem key={item} value={item}>
                {item}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      ))}
    </Box>
  );
};

export default AppearanceOptions;
