import { createTheme, Theme } from '@mui/material/styles';

type FontSize = 'small' | 'medium' | 'large';
type FontFamily = 'Arial' | 'Times New Roman' | 'Courier New';

//Multiplier for Font Size, if medium is selected then multiplier is set to 1 (see Font Size calculation in createDynamicTheme)
const getFontSizeMultiplier = (size: FontSize): number => {
  switch (size) {
    case 'small':
      return 0.875;
    case 'large':
      return 1.125;
    default:
      return 1;
  }
};

const getFontFamilyString = (family: FontFamily): string => {
  return `${family}, sans-serif`;
};

export const createDynamicTheme = (
  mode: 'light' | 'dark',
  fontSize: FontSize = 'medium',
  fontFamily: FontFamily = 'Arial',
): Theme => {
  const multiplier = getFontSizeMultiplier(fontSize);
  const fontFamilyString = getFontFamilyString(fontFamily);

  if (mode === 'dark') {
    return createTheme({
      palette: {
        mode: 'dark',
        primary: {
          main: '#819BB1',
          light: '#9CB4C6',
          dark: '#506D84',
          contrastText: '#FFFFFF',
        },
        secondary: {
          main: '#7F9FB3',
          light: '#9CB4C6',
          dark: '#5B738A',
        },
        background: {
          default: '#1A1F25',
          paper: '#242A31',
        },
        text: {
          primary: '#E4E9EF',
          secondary: '#B0BAC5',
        },
        divider: '#3A4249',
        error: {
          main: '#f44336',
          light: '#e57373',
          dark: '#d32f2f',
          contrastText: '#FFFFFF',
        },
        success: {
          main: '#66bb6a',
          light: '#81c784',
          dark: '#388e3c',
          contrastText: '#FFFFFF',
        },
        warning: {
          main: '#ffa726',
          light: '#ffb74d',
          dark: '#f57c00',
          contrastText: '#FFFFFF',
        },
      },
      typography: {
        fontFamily: fontFamilyString,
        h1: {
          fontSize: `${(2.5 * multiplier).toString()}rem`,
          fontWeight: 700,
          color: '#E4E9EF',
        },
        h2: {
          fontSize: `${(2 * multiplier).toString()}rem`, // 2 * multiplier (medium = 1, small = 0.875, large = 1.125)
          fontWeight: 600,
          color: '#819BB1',
        },
        h3: {
          fontSize: `${(1.75 * multiplier).toString()}rem`,
          fontWeight: 600,
        },
        h4: {
          fontSize: `${(1.5 * multiplier).toString()}rem`,
          fontWeight: 600,
        },
        h5: {
          fontSize: `${(1.25 * multiplier).toString()}rem`,
          fontWeight: 600,
        },
        h6: {
          fontSize: `${multiplier.toString()}rem`,
          fontWeight: 600,
        },
        body1: {
          fontSize: `${multiplier.toString()}rem`,
        },
        body2: {
          fontSize: `${(0.875 * multiplier).toString()}rem`,
        },
        button: {
          textTransform: 'none',
          fontWeight: 600,
          fontSize: `${(0.875 * multiplier).toString()}rem`,
        },
      },
      components: {
        MuiCard: {
          styleOverrides: {
            root: {
              backgroundColor: '#242A31',
              border: '1px solid #3A4249',
              borderRadius: '14px',
              boxShadow: 'none',
            },
          },
        },
        MuiPaper: {
          styleOverrides: {
            root: {
              backgroundColor: '#242A31',
            },
          },
        },
        MuiButton: {
          styleOverrides: {
            root: {
              borderRadius: '10px',
              fontWeight: 600,
            },
          },
          variants: [
            {
              props: { variant: 'contained', color: 'primary' },
              style: {
                backgroundColor: '#506D84',
                color: '#FFFFFF',
                '&:hover': {
                  backgroundColor: '#3B5366',
                },
              },
            },
          ],
        },
        //@ts-expect-error MediaNight
        MuiDataGrid: {
          styleOverrides: {
            root: {
              backgroundColor: '#242A31',
            },
            columnHeaderTitle: {
              fontWeight: 'bold',
            },
            columnHeaders: {
              backgroundColor: '#2F3841',
              color: '#E4E9EF',
            },
            row: {
              '&:nth-of-type(odd)': {
                backgroundColor: '#1E252C',
              },
              '&:hover': {
                backgroundColor: '#3A4249',
              },
            },
          },
        },
      },
    });
  }

  return createTheme({
    palette: {
      mode: 'light',
      primary: {
        main: '#506D84',
        light: '#819BB1',
        dark: '#3B5366',
        contrastText: '#FFFFFF',
      },
      secondary: {
        main: '#7F9FB3',
        light: '#B0C7D8',
        dark: '#5B738A',
      },
      background: {
        default: '#F1F5F9',
        paper: '#FFFFFF',
      },
      text: {
        primary: '#2B3A47',
        secondary: '#546D82',
      },
      divider: '#D7E1E8',
      error: {
        main: '#f44336',
        light: '#ffcdd2',
        dark: '#d32f2f',
        contrastText: '#FFFFFF',
      },
      success: {
        main: '#4caf50',
        light: '#dcedc8',
        dark: '#388e3c',
        contrastText: '#FFFFFF',
      },
      warning: {
        main: '#ffc107',
        light: '#ffecb3',
        dark: '#ffa000',
        contrastText: '#FFFFFF',
      },
    },
    typography: {
      fontFamily: fontFamilyString,
      h1: {
        fontSize: `${(2.5 * multiplier).toString()}rem`,
        fontWeight: 700,
        color: '#2B3A47',
      },
      h2: {
        fontSize: `${(2 * multiplier).toString()}rem`,
        fontWeight: 600,
        color: '#506D84',
      },
      h3: {
        fontSize: `${(1.75 * multiplier).toString()}rem`,
        fontWeight: 600,
      },
      h4: {
        fontSize: `${(1.5 * multiplier).toString()}rem`,
        fontWeight: 600,
      },
      h5: {
        fontSize: `${(1.25 * multiplier).toString()}rem`,
        fontWeight: 600,
      },
      h6: {
        fontSize: `${multiplier.toString()}rem`,
        fontWeight: 600,
      },
      body1: {
        fontSize: `${multiplier.toString()}rem`,
      },
      body2: {
        fontSize: `${(0.875 * multiplier).toString()}rem`,
      },
      button: {
        textTransform: 'none',
        fontWeight: 600,
        fontSize: `${(0.875 * multiplier).toString()}rem`,
      },
    },
    components: {
      MuiCard: {
        styleOverrides: {
          root: {
            backgroundColor: '#FFFFFF',
            border: '1px solid #D7E1E8',
            borderRadius: '14px',
            boxShadow: 'none',
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundColor: '#FFFFFF',
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: '10px',
            fontWeight: 600,
          },
        },
        variants: [
          {
            props: { variant: 'contained', color: 'primary' },
            style: {
              backgroundColor: '#506D84',
              color: '#FFFFFF',
              '&:hover': {
                backgroundColor: '#3B5366',
              },
            },
          },
        ],
      },
      //@ts-expect-error MediaNight
      MuiDataGrid: {
        styleOverrides: {
          root: {
            backgroundColor: '#FFF',
          },
          columnHeaderTitle: {
            fontWeight: 'bold',
          },
          columnHeaders: {
            backgroundColor: '#506D84',
            color: '#2B3A47',
          },
          row: {
            '&:nth-of-type(odd)': {
              backgroundColor: '#F9FBFC',
            },
            '&:hover': {
              backgroundColor: '#D7E1E8',
            },
          },
        },
      },
    },
  });
};

// Default export for backward compatibility
export default createDynamicTheme('light');
