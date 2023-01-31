import { ThemeOptions } from '@mui/material/styles';
import colors from './colors';
import fontColors from './fontColor';

const breakpoints = {
  values: {
    xs: 0,
    sm: 600,
    md: 800,
    lg: 1200,
    xl: 1536,
  },
};

// Needed to create extra variants
declare module '@mui/material/Button' {
  interface ButtonPropsVariantOverrides {light: true; dark: true; }
}

const standardThemeOptions:ThemeOptions = {
  palette: {
    primary: {
      main: colors.primary[500],
      light: colors.primary[200],
      dark: colors.primary[800],
      contrastText: fontColors.secondary
    },
    secondary: {
      main: colors.accent[500],
      light: colors.accent[500],
      dark: colors.accent[500],
      contrastText: fontColors.secondary
    },
    text: {
      primary: fontColors.primary,
      secondary: fontColors.secondary,
    },
    divider: colors.accent[500]
  },
  typography: {
    fontFamily: 'Open Sans',
    fontSize: 18,
    h1: {
      fontFamily: 'Friends UltraBold',
      fontSize: '80px',
      lineHeight: 1.2,
      marginBottom: '2rem',
      [`@media screen and (max-width: ${breakpoints.values.md}px)`]: {
        fontSize: '38px'
      },
    },
    h2: {
      fontFamily: 'Friends UltraBold',
      fontSize: '48px',
      lineHeight: 1.1,
      marginBottom: '1.8rem',
      [`@media screen and (max-width: ${breakpoints.values.sm}px)`]: {
        fontSize: '30px'
      },
    },
    h3: {
      fontFamily: 'Friends SemiBold',
      fontSize: '32px',
      lineHeight: 1.1,
      marginBottom: '1.8rem',
      [`@media screen and (max-width: ${breakpoints.values.sm}px)`]: {
        fontSize: '24px'
      },
    },
    h4: {
      fontFamily: 'Friends Regular',
      fontSize: '24px',
      lineHeight: 1.1,
      marginBottom: '1.8rem',
      [`@media screen and (max-width: ${breakpoints.values.sm}px)`]: {
        fontSize: '24px'
      },
    },
    subtitle1: {
      fontFamily: 'Friends UltraBold',
      fontSize: '32px',
      lineHeight: 1.1,
      [`@media screen and (max-width: ${breakpoints.values.md}px)`]: {
        fontSize: '18px'
      },
      color: '#DCD8D8',
    },
    caption: {
      fontFamily: 'Open Sans',
      fontWeight: 600,
      fontSize: '18px',
      lineHeight: 1.1,
      [`@media screen and (max-width: ${breakpoints.values.sm}px)`]: {
        fontSize: '16px'
      },
    },
    body1: {
      fontFamily: 'Open Sans',
      fontWeight: 400,
      fontSize: '18px',
      lineHeight: 1.4,
      [`@media screen and (max-width: ${breakpoints.values.sm}px)`]: {
        fontSize: '16px'
      },
    },
    button: {
      fontFamily: 'Open Sans',
      fontWeight: 600,
      fontSize: '16px',
      textTransform: 'none',
      letterSpacing: '0.5px',
      [`@media screen and (max-width: ${breakpoints.values.sm}px)`]: {
        fontSize: '14px'
      },
    }
  },
  transitions: {
    duration: {
      shortest: 150,
      shorter: 200,
      short: 250,
      standard: 300,
      complex: 375,
      enteringScreen: 225,
      leavingScreen: 195,
    },
    easing: {
      easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
      easeOut: 'cubic-bezier(0.0, 0, 0.2, 1)',
      easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
      sharp: 'cubic-bezier(0.4, 0, 0.6, 1)',
    },
  },
  breakpoints: {
    values: {
      xs: breakpoints.values.xs,
      sm: breakpoints.values.sm,
      md: breakpoints.values.md,
      lg: breakpoints.values.lg,
      xl: breakpoints.values.xl,
    },
  },
  components: {
    MuiButton: {
      variants: [
        {
          props: { variant: 'light' },
          style: {
            fontWeight: 600,
            backgroundColor: colors.white,
            color: fontColors.primary,
            borderRadius: '50px',
            padding: '8px 30px 8px 30px',
            transition: 'transform 0.1s',
            '&:hover': {
              backgroundColor: colors.white,
              transform: 'scale(1.02)',
            }
          }          
        },
        {
          props: { variant: 'dark' },
          style: {
            fontWeight: 600,
            backgroundColor: colors.primary['500'],
            color: fontColors.secondary,
            borderRadius: '50px',
            padding: '8px 30px 8px 30px',
            transition: 'transform 0.1s',
            '&:hover': {
              backgroundColor: colors.primary[500],
              transform: 'scale(1.02)',
            }
          }
        },
        {
          props: { variant: 'outlined' },
          style: {
            fontWeight: 600,
            border: `2px ${colors.primary['500']} solid`,
            color: fontColors.primary,
            borderRadius: '50px',
            padding: '8px 30px 8px 30px',
            transition: 'transform 0.1s',
            '&:hover': {
              backgroundColor: 'rgba(255, 0, 0, 0);',
              border: `2px ${colors.primary['500']} solid`,
              transform: 'scale(1.02)',
            }
          }
        },
        {
          props: { variant: 'text' },
          style: {
            fontWeight: 600,
            color: fontColors.primary,
            textTransform: 'lowercase',
            transition: 'transform 0.1s color 0.1s',
            '&:hover': {
              backgroundColor: 'rgba(255, 0, 0, 0);',
              transform: 'scale(1.02)',
              color: fontColors.accent,
            }
          }
        },
      ]
    },
    MuiListItemButton: {
      variants: [
        {
          props: { },
          style: {
            fontWeight: 600,
            color: fontColors.primary,
            textTransform: 'none',
            transition: 'color 0.2s',
            '&:hover': {
              backgroundColor: 'rgba(255, 0, 0, 0);',
              color: fontColors.accent,
            }
          }
        },
      ],
    },
    MuiInputLabel: {
      styleOverrides: {
          root: {
            color: colors.primary['500'],
          },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            '& fieldset': {
              borderColor: colors.primary['500'],
              borderWidth: '1px',
            },
            '&:hover fieldset': {
              borderColor: colors.primary['800'],
              borderWidth: '0.15rem',
            },
            '&.Mui-focused fieldset': {
              borderColor: colors.primary['800'],
            },
          },
        },
    },
    }
  },
};

export default standardThemeOptions;
