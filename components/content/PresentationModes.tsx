'use client';

import { usePresentationModeCycle } from '@/hooks/usePresentationModeCycle';

// Alt + ` cycles business-card and scene-only modes, used for share-card captures.
export default function PresentationModes() {
  usePresentationModeCycle();
  return null;
}
