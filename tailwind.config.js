/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./*.html', './assets/js/*.js'],
  theme: {
    extend: {
      colors: {
        // brand: the deep blue of the "ATTILA" lettering and roof line (profile.png, #0d4ea3)
        brand: { DEFAULT: '#0D4EA3', bright: '#1673E6' /* top of the blue gradient in the logo card (cover.jpg) */ },
        // sky: the light blue background of the profile picture (profile.png, #63a3f2); used for the one colour band
        sky: { DEFAULT: '#63A3F2', soft: '#DCEAFB' },
        // action: Call, quote and links. Same deep logo blue, so buttons read as the brand (7.6:1 on white)
        action: { DEFAULT: '#0D4EA3', hover: '#0A3F86' },
        // ink: hammer and chimney grey in the logo (#3a3c3f) pushed darker and toward the blue
        ink: { DEFAULT: '#16212E', soft: '#3A3C3F', muted: '#566170' },
        // plaster: the off-white of the freshly painted walls in the work photos (img-003)
        plaster: { DEFAULT: '#F5F3EE', deep: '#EAE6DE' },
        // oak: the herringbone floor in the work photos (img-002 / img-004); used only for thin lines and the parquet motif
        oak: { DEFAULT: '#B07A45', light: '#D9B68C' },
      },
      fontFamily: {
        // League Spartan: heavy geometric capitals, the closest open face to the "ATTILA" lettering
        display: ['"League Spartan"', '"Trebuchet MS"', 'system-ui', 'sans-serif'],
        // Albert Sans: plain, sturdy body text
        sans: ['"Albert Sans Variable"', 'system-ui', '-apple-system', '"Segoe UI"', 'sans-serif'],
      },
      maxWidth: { site: '1220px' },
    },
  },
  plugins: [],
};
