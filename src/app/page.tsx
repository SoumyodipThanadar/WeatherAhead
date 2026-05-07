import { CloudSun } from 'lucide-react'

export default function HomePage(){
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
      <CloudSun size={48} className="text-primary opacity-50" />
      <h1 className="text-2xl font-bold"> Welcome to WeatherAhead</h1>
      <p className="text-sm text-muted-foreground">
        Click <strong>Weather</strong> in the sidebar to explore ahead.
      </p>
      
    </div>
  )
}