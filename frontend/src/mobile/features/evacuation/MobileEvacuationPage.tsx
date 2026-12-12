import { useState } from 'react';
import { Link } from 'react-router';
import {
  DEFAULT_EVAC_LAYERS,
  type EvacLayerKey,
  type EvacLayerVisibility,
} from '../../../features/evacuation/components/EvacMapLayersControl';
import { useEvacuationRouting } from '../../../features/evacuation/useEvacuationRouting';
import { useHazardZones } from '../../../lib/hazardZones';
import { useWithBase } from '../../../lib/routeBase';
import { hotlinesPath } from '../../../routes';
import { MobileEvacuationCenters } from './components/MobileEvacuationCenters';
import { MobileEvacuationMap } from './components/MobileEvacuationMap';

/**
 * Evacuation Plans on mobile: the map on top, the controls and the collapsible centers list underneath.
 * `isolate` keeps the map's own layers (z-index up to 1000) inside this section, so the full-screen menu opens over everything.
 */
export function MobileEvacuationPage() {
  const withBase = useWithBase();
  const { centers, selectedId, select, userLocation, setUserLocation, locate, focus } = useEvacuationRouting();
  const hazardZones = useHazardZones();
  const [layers, setLayers] = useState<EvacLayerVisibility>(DEFAULT_EVAC_LAYERS);

  const toggleLayer = (key: EvacLayerKey) => setLayers((curr) => ({ ...curr, [key]: !curr[key] }));

  return (
    <section aria-label="Evacuation plans" className="relative isolate flex flex-1 flex-col">
      <div className="relative min-h-72 flex-1">
        <MobileEvacuationMap
          centers={centers}
          selectedId={selectedId}
          onSelect={select}
          userLocation={userLocation}
          focus={focus}
          onPickLocation={setUserLocation}
          hazardZones={hazardZones}
          layers={layers}
          onToggleLayer={toggleLayer}
        />
      </div>

      <div className="flex flex-col gap-2.5 rounded-t-slide bg-white px-3.5 pt-3 pb-4 shadow-mobile-sheet">
        <div className="flex justify-between">
          <button
            type="button"
            onClick={locate}
            className="flex h-10 w-mobile-evac-pill cursor-pointer items-center gap-3.5 rounded-xl border border-ink-soft/50 bg-card pl-3.5 text-sm font-bold text-ink-soft"
          >
            <span aria-hidden className="size-3 rounded-full bg-you" />
            Your location
          </button>
          <Link
            to={withBase(hotlinesPath('police'))}
            className="flex h-10 w-mobile-evac-hotlines cursor-pointer items-center justify-center rounded-xl bg-primary text-mobile-priority font-bold text-card shadow-mobile-button hover:brightness-110"
          >
            Emergency Hotlines
          </Link>
        </div>
        <MobileEvacuationCenters centers={centers} selectedId={selectedId} onSelect={select} />
      </div>
    </section>
  );
}
