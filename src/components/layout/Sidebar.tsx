import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import * as Icons from 'lucide-react'
import { menuItems } from '../../data'
import { cn } from '../../utils/cn'

interface SidebarProps {
  isOpen: boolean
  setIsOpen: (open: boolean) => void
}

export default function Sidebar({ isOpen, setIsOpen }: SidebarProps) {
  const location = useLocation()
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set())

  const toggleExpand = (id: string) => {
    const newExpanded = new Set(expandedItems)
    if (newExpanded.has(id)) {
      newExpanded.delete(id)
    } else {
      newExpanded.add(id)
    }
    setExpandedItems(newExpanded)
  }

  const getIcon = (iconName: string) => {
    const Icon = (Icons as any)[iconName]
    return Icon ? <Icon className="w-5 h-5" /> : null
  }

  const renderMenuItem = (item: any, level: number = 0) => {
    const isActive = location.pathname === item.path
    const isExpanded = expandedItems.has(item.id)
    const hasChildren = item.children && item.children.length > 0

    return (
      <div key={item.id}>
        <div
          className={cn(
            'flex items-center justify-between px-4 py-3 cursor-pointer transition-colors',
            isActive
              ? 'bg-primary/10 text-primary border-r-4 border-primary'
              : 'text-text-secondary hover:bg-primary/5 hover:text-primary',
            level > 0 && 'pl-12'
          )}
          onClick={() => {
            if (hasChildren) {
              toggleExpand(item.id)
            } else if (item.path) {
              setIsOpen(false)
            }
          }}
        >
          <div className="flex items-center space-x-3">
            {getIcon(item.icon)}
            <span className="text-sm font-medium">{item.label}</span>
          </div>
          <div className="flex items-center space-x-2">
            {item.badge && (
              <span className="px-2 py-0.5 text-xs bg-danger text-white rounded-full">
                {item.badge}
              </span>
            )}
            {hasChildren && (
              <motion.div
                animate={{ rotate: isExpanded ? 180 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <Icons.ChevronDown className="w-4 h-4" />
              </motion.div>
            )}
          </div>
        </div>

        {hasChildren && (
          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                {item.children.map((child: any) => (
                  <Link
                    key={child.id}
                    to={child.path || '#'}
                    onClick={() => setIsOpen(false)}
                  >
                    {renderMenuItem(child, level + 1)}
                  </Link>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </div>
    )
  }

  return (
    <>
      {/* Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed left-0 top-0 h-full w-72 bg-white border-r border-border z-50 overflow-y-auto transition-transform duration-300',
          isOpen ? 'translate-x-0' : '-translate-x-full',
          'lg:static lg:translate-x-0 lg:block'
        )}
      >
        <div className="p-4 border-b border-border">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
              <Icons.Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-primary">Indian Navy</h2>
              <p className="text-xs text-text-secondary">Digital Portal</p>
            </div>
          </div>
        </div>

        <nav className="py-4">
          {menuItems.map((item) => (
            <Link key={item.id} to={item.path || '#'}>
              {renderMenuItem(item)}
            </Link>
          ))}
        </nav>
      </aside>
    </>
  )
}
