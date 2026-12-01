import { MEDIA } from '../../data/media.js'
import { cx } from '../ui/Primitives.jsx'
import {
  AccuracyScene,
  ManualUpdateScene,
  RackScene,
  SearchingScene,
} from './WarehouseScenes.jsx'
import {
  BarcodeScene,
  DispatchScene,
  ExpiryScene,
  FmcgScene,
  GlassesStudioScene,
  VoiceUpdateScene,
} from './ProductScenes.jsx'
import {
  ManagerScene,
  OwnerScene,
  PickerScene,
  WorkerWithGlassesScene,
} from './PeopleScenes.jsx'

const SCENES = {
  'glasses-studio': GlassesStudioScene,
  worker: WorkerWithGlassesScene,
  rack: RackScene,
  searching: SearchingScene,
  manual: ManualUpdateScene,
  accuracy: AccuracyScene,
  barcode: BarcodeScene,
  'voice-update': VoiceUpdateScene,
  expiry: ExpiryScene,
  dispatch: DispatchScene,
  fmcg: FmcgScene,
  owner: OwnerScene,
  manager: ManagerScene,
  picker: PickerScene,
}

/**
 * Renders the artwork for a media slot.
 *
 * Reads `src/data/media.js`, so swapping in real photography is a one-line
 * change there rather than an edit across every section. The element always
 * fills its parent and keeps its aspect ratio, so no section ever shifts
 * layout while loading.
 */
export default function Visual({ slot, className, caption, ratio }) {
  const entry = MEDIA[slot]

  if (!entry) {
    if (import.meta.env.DEV) console.warn(`[Visual] unknown media slot: ${slot}`)
    return null
  }

  if (entry.photo) {
    return (
      <img
        src={entry.photo}
        alt={entry.alt}
        loading="lazy"
        decoding="async"
        className={cx('h-full w-full object-cover', className)}
        style={ratio ? { aspectRatio: ratio } : undefined}
      />
    )
  }

  const SceneComponent = SCENES[entry.scene]
  if (!SceneComponent) {
    if (import.meta.env.DEV) console.warn(`[Visual] unknown scene: ${entry.scene}`)
    return null
  }

  return (
    <SceneComponent
      className={cx('h-full w-full', className)}
      caption={caption}
      label={entry.alt}
    />
  )
}

export { SCENES }
