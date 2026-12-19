import { ImageResponse } from 'next/og'
 
// Image metadata
export const size = {
  width: 32,
  height: 32,
}
export const contentType = 'image/png'
 
// Image generation
// Favicon colours. This image is drawn at build time and can't read CSS variables,
// so these copy --grad-cta and --text-primary from globals.css: keep them in sync.
const BG = 'linear-gradient(135deg, #FF8A3D 0%, #FB6013 55%, #E6510D 100%)'
const INK = '#111111'

export default function Icon() {
  return new ImageResponse(
    (
      // ImageResponse JSX element
      <div
        style={{
          fontSize: 20,
          background: BG,
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: INK,
          borderRadius: '5px', // Optional: rounded corners
          fontWeight: 900,     // Extra Bold
          fontFamily: 'sans-serif',
        }}
      >
        A
      </div>
    ),
    { ...size }
  )
}