import { Suspense, lazy } from 'react'
import { cx } from '../ui/Primitives.jsx'

/**
 * three.js and react-three-fiber are roughly a megabyte of JavaScript before
 * compression, so they are split into their own chunks and only requested on
 * devices that will actually render the 3D stage. Phones, low-powered
 * machines and visitors who prefer reduced motion never download them.
 */
const GlassesCanvas = lazy(() => import('./GlassesCanvas.jsx'))

function Skeleton({ className }) {
  return (
    <div className={cx('grid h-full w-full place-items-center', className)}>
      <div className="flex flex-col items-center gap-3">
        <span className="h-9 w-9 animate-spin rounded-full border-2 border-stone border-t-forest" />
        <span className="type-eyebrow text-ash">Preparing 3D</span>
      </div>
    </div>
  )
}

export default function LazyGlassesCanvas({ className, ...props }) {
  return (
    <Suspense fallback={<Skeleton className={className} />}>
      <GlassesCanvas className={className} {...props} />
    </Suspense>
  )
}
