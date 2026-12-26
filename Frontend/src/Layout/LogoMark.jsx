import laaLogo from '../assets/laa-logo.png'
import laaLogoWhite from '../assets/laa-logo-white.png'

const LogoMark = ({ inverted = false, className = '' }) => {
  return (
    <img
      src={inverted ? laaLogoWhite : laaLogo}
      alt="Lucknow Architects Association"
      width={643}
      height={225}
      className={`block w-auto select-none object-contain ${
        inverted ? 'h-12 sm:h-14' : 'h-11 sm:h-12'
      } ${className}`}
    />
  )
}

export default LogoMark
