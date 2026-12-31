import logoDark from '../assets/laa-logo.png'
import logoWhite from '../assets/laa-logo-white.png'

const LogoMark = ({ inverted = false, className = 'h-10' }) => (
  <img
    src={inverted ? logoWhite : logoDark}
    alt="Lucknow Architects Association"
    className={`${className} w-auto object-contain`}
  />
)

export default LogoMark
