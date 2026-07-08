import { motion } from 'framer-motion'
import CountUp from 'react-countup'
import * as Icons from 'lucide-react'
import { cn } from '../../utils/cn'

interface StatCardProps {
  label: string
  value: number
  icon: string
  color?: string
  trend?: string
  className?: string
}

export default function StatCard({ label, value, icon, color = 'primary', trend, className }: StatCardProps) {
  const Icon = (Icons as any)[icon]
  const colorClasses: Record<string, string> = {
    primary: 'bg-primary/10 text-primary',
    secondary: 'bg-secondary/10 text-secondary',
    accent: 'bg-accent/10 text-accent',
    success: 'bg-success/10 text-success',
    warning: 'bg-warning/10 text-warning',
    danger: 'bg-danger/10 text-danger',
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={cn('bg-white rounded-lg shadow-card border border-border p-6', className)}
    >
      <div className="flex items-center justify-between">
        <div className={cn('w-12 h-12 rounded-lg flex items-center justify-center', colorClasses[color] || colorClasses.primary)}>
          <Icon className="w-6 h-6" />
        </div>
        {trend && (
          <span className={cn(
            'text-xs font-medium px-2 py-1 rounded-full',
            trend.startsWith('+') ? 'bg-success/10 text-success' : 'bg-danger/10 text-danger'
          )}>
            {trend}
          </span>
        )}
      </div>
      <div className="mt-4">
        <h3 className="text-3xl font-bold text-text-primary">
          <CountUp end={value} duration={2} separator="," />
        </h3>
        <p className="text-sm text-text-secondary mt-1">{label}</p>
      </div>
    </motion.div>
  )
}
