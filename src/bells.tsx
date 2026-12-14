import { GenIcon, type IconTree, type IconType } from 'react-icons'
import {
  PiFlowerLotus,
  PiFlowerLotusDuotone,
  PiMountains,
  PiMountainsDuotone,
  PiSpiral,
  PiSpiralDuotone,
} from 'react-icons/pi'
import type { BellSound } from './model'

// Phosphor has no plain bowl, so this is its steaming bowl without the steam,
// moved up to the middle of the grid.
const BOWL_FILL: IconTree = {
  tag: 'path',
  attr: {
    d: 'M224,120a96,96,0,0,1-56,87.3V216a8,8,0,0,1-8,8H96a8,8,0,0,1-8-8v-8.7A96,96,0,0,1,32,120Z',
    opacity: '0.2',
  },
  child: [],
}
const BOWL_LINE: IconTree = {
  tag: 'path',
  attr: {
    d: 'M224,112H32a8,8,0,0,0-8,8,104.35,104.35,0,0,0,56,92.28V216a16,16,0,0,0,16,16h64a16,16,0,0,0,16-16v-3.72A104.35,104.35,0,0,0,232,120,8,8,0,0,0,224,112Zm-59.34,88a8,8,0,0,0-4.66,7.27V216H96v-8.71A8,8,0,0,0,91.34,200a88.29,88.29,0,0,1-51-72H215.63A88.29,88.29,0,0,1,164.66,200Z',
  },
  child: [],
}
const bowl = (child: IconTree[]) =>
  GenIcon({
    tag: 'svg',
    attr: { viewBox: '0 0 256 256', fill: 'currentColor' },
    child: [{ tag: 'g', attr: { transform: 'translate(0 -44)' }, child }],
  })

// Regular icons for the summary line, and duotone for the larger bell picker.
export const BELL_ICONS: Record<BellSound, IconType> = {
  temple: PiMountains,
  bowl: bowl([BOWL_LINE]),
  zen: PiFlowerLotus,
  deep: PiSpiral,
}
export const BELL_ICONS_DUOTONE: Record<BellSound, IconType> = {
  temple: PiMountainsDuotone,
  bowl: bowl([BOWL_FILL, BOWL_LINE]),
  zen: PiFlowerLotusDuotone,
  deep: PiSpiralDuotone,
}
