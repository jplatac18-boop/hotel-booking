// src/layouts/PublicAnimatedLayout.jsx
import { Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'

const variants = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
}

function PublicAnimatedLayout() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        variants={variants}
        initial="initial"
        animate="animate"
        exit="exit"
        transition={{ duration: 0.18, ease: 'easeInOut' }}
        className="min-h-[calc(100vh-3.5rem)] bg-app-bg dark:bg-slate-950"
      >
        <Outlet />
      </motion.div>
    </AnimatePresence>
  )
}

export default PublicAnimatedLayout
