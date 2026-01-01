const defaultTheme = require('tailwindcss/defaultTheme');

const config = {
  corePlugins: {
    preflight: false,
  },
  important: '#root',
  darkMode: ['class'],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  prefix: '',
  theme: {
    fontFamily: {
      exo2: ['"Exo 2"', 'system-ui', 'sans-serif'],
    },
    extend: {
      screens: {
        xs: { max: '767px' },
        sm: { min: '768px' },
        mx: { min: '1025px' },
        md: { min: '1440px' },
        lg: { min: '1920px' },
      },
      boxShadow: {
        topOnly: '0px 0px 5px 0px #95989A',
        rightOnly: '3px 0px 5px 0px #0000001A',
        leftOnly: '-12px 4px 12px 0px #0000001A',
        accordionInner:
          '2.83px 0px 0px 0px #A9D4FF inset, 0px 0.38px 0px 0px #A9D4FF',
        popperShadow: '0px 3.2px 9.6px 0px #00000040',
        innerShadow: '0px 1px 1px 0px #82AADA66 inset',
        headerShadow: '0px 1px 1px 0px #0000001A',
        tooltip: '0px 44px 44px -7px #00000014;',
      },
      backgroundImage: {
        'recovery-gradient':
          'linear-gradient(274.42deg, #92A3FD 0%, #9DCEFF 124.45%)',
        'chat-resolve-gradient':
          'linear-gradient(272.91deg, rgba(0, 117, 255, 0.16) 5.17%, rgba(0, 64, 139, 0.16) 128.92%)',
        'profile-gradient': 'linear-gradient(180deg, #EDCCCC 0%, #CCDEED 100%)',
        'video-gradient':
          'linear-gradient(0deg, rgba(0, 0, 0, 0.7) 0%, rgba(102, 102, 102, 0.7) 100%)',
        'line-gradient':
          'linear-gradient(270deg, rgba(255, 255, 255, 0) 0%, #FFFFFF 49.08%, rgba(128, 128, 128, 0.1) 99.31%)',
        'line-gradient-1':
          'linear-gradient(270deg, rgba(255, 255, 255, 0) 0%, #FFFFFF 49.08%, rgba(255, 255, 255, 0) 99.31%)',
      },
      colors: {
        textPrimary: {
          100: '#1B1B1B',
        },
        textSecondary: {
          100: '#808080',
          200: '#FAFAFA',
        },
        secondary: {
          100: '#ECECEC',
          200: '#616161',
          300: '#F0F0F0',
          400: '#FFFDFD',
          500: '#FDFEFF',
          600: '#F9F9F9',
        },
        shadow: '#95989A',
        red: {
          100: '#FC1919',
          200: '#F35050',
          300: '#F0002B',
          400: '#F35050',
          500: '#DE252A',
          600: '#F13C3C',
        },
        blue: {
          100: '#0075FF',
          200: '#00408B',
          300: '#E3F2FD',
          400: '#BFDBFE',
        },
        green: {
          100: '#34C81C',
          200: '#00B292',
        },
        yellow: {
          100: '#F8C308',
          200: '#F7F00D',
          300: '#FF9900',
        },
        gradientColors: {
          100: '#001AFF',
          200: '#00C2FF',
          300: '#00FF94',
          400: '#DBFF00',
          500: '#92A3FD',
          600: '#9DCEFF',
        },
        black: '#000',
        white: '#ffffff',
        transparent: 'transparent',
        borderColor: '#E4E4E4',
        backgroundColor: '#F0F0F3',
        tableBackgroundColor: '#ffffff',
        header: '#F7F7F7',
      },
    },
  },
  plugins: [],
};

export default config;
