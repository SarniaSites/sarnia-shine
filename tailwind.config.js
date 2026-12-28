/** Sarnia Shine. Colours are named by the job they do, with where each one came from. */
export default {
  content: ['./src/**/*.mjs', './assets/js/*.js'],
  theme: {
    extend: {
      colors: {
        action: '#e5b143',  // gold. The ring in the logo runs #ebb84d to #e4b95a, the vacuum wheel is #d7a63d. Buttons, prices, one full band
        amber: '#8a5f0c',   // the same gold, darkened until it reads as small text on white
        ink: '#14130f',     // the logo's black ground (#0a0a08), lifted a touch
        paper: '#ffffff',   // the white of the house in the logo
        mist: '#e9ecec',    // the pale wall in the hero photo
        stone: '#55564f',   // quieter text on white and mist
      },
      fontFamily: {
        display: ['"Gabarito"', 'system-ui', 'sans-serif'],    // round, heavy letters close to the logo's own
        sans: ['"Golos Text"', 'system-ui', 'sans-serif'],
      },
      maxWidth: { site: '80rem' },
      borderRadius: { DEFAULT: '3px' },
    },
  },
};
