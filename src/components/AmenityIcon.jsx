// src/components/AmenityIcon.jsx
import {
  IconWifi,
  IconWind,
  IconToolsKitchen2,
  IconDeviceTv,
} from '@tabler/icons-react'

const ICON_MAP = {
  WiFi: IconWifi,
  'Aire acondicionado': IconWind,
  Cocina: IconToolsKitchen2,
  TV: IconDeviceTv,
}

function AmenityIcon({ name, className = 'h-4 w-4' }) {
  const Icon = ICON_MAP[name]
  if (!Icon) return null

  return (
    <Icon className={`${className} text-app-muted dark:text-slate-100`} />
  )
}

export default AmenityIcon
