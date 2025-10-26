/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./public/**/*.{html,js,ts,jsx,tsx}",
  ],
  theme: {
    borderRadius: {
      'xs': '5px',
      'md': '6px',
      'lg': '8px',
      'xl': '10px',
      'full': '24px',
      'semifull': '23.5px',
      '3xl': '100px'
    },
    extend: {
      fontFamily: {
          sans: ['Open Sans', 'sans-serif'],
      },
      boxShadow: {
          'custom-light': '0px 1px 0px 0px #00000029',
      },
      colors: {
          'primary-green': '#76CC11',
          'light-green': '#DFFBDF',
          'light-green-2': '#6FBB17',
          'dark-green': '#00A500',
          'dark-green-2': '#63b800',
          'green': '#00FF00',
          'cream': '#FFF5D3',
          'yellow': '#FFFF00',
          'dark-gray': '#595959',
          'gray': '#B8B8B8',
          'gray-2': '#ADB5BD',
          'gray-3': '#D9D9D9',
          'gray-4': '#575757',
          'gray-5': '#8D8D8D',
          'gray-6': '#B5B5B5',
          'gray-7': '#C2C2C2',
          'gray-8': '#EBEBEB',
          'gray-9': '#D7D7D7',
          'light-gray': '#F6F6F6',
          'light-gray-2': '#EEEEEE',
          'light-gray-3': '#A8A8A8',
          'light-gray-4': '#959595',
          'light-gray-5': '#F3F3F3',
          'red': '#FF0000',
          'blue': '#007AFF',
          'darker-blue': '#0053ad',
          'darker-blue-2': '#298dff',
          'darker': '#8C8C8C',
          'black': '#000000',
      },
      fontSize: {
          'base': ['16px', {
              lineHeight: '140%',
          }],
          'xs': ['12px', {
              lineHeight: '140%',
          }],
          'sm': ['14px', {
              lineHeight: '140%',
          }],
          'lg': ['18px', {
              lineHeight: '140%',
          }],
          'xl': ['20px', {
              lineHeight: '140%',
          }],
          '2xl': ['24px', {
              lineHeight: '140%',
          }],
          '3xl': ['30px', {
              lineHeight: '140%',
          }],
          '7xl': ['72px', {
              lineHeight: '140%'
          }]
      },
      spacing: {
        '4.5': '18px',
        '5.5': '22px',
        '6.5': '26px',
        '7.5': '30px',
        '8.5': '34px'
      }
    },
  },
  plugins: [],
}

