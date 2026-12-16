import type { CustomCardSuggestion } from '@homeassistant-extras/hass/data/lovelace_custom_cards';
import type { HomeAssistant } from '@homeassistant-extras/hass/types';

/** Integrations whose devices the Pi-hole card can display */
const PI_HOLE_PLATFORMS = ['pi_hole_v6', 'pi_hole'];

/**
 * Suggests the Pi-hole card for an entity in Home Assistant's card picker.
 *
 * A suggestion is only offered when the entity comes from a Pi-hole
 * integration (`pi_hole_v6` or the official `pi_hole`) and belongs to a
 * device, since the card is configured by `device_id`.
 *
 * @param {HomeAssistant} hass - The Home Assistant object
 * @param {string} entityId - The entity selected in the card picker
 * @returns {CustomCardSuggestion[] | null} Suggestions, or `null` if unsupported
 */
export const getEntitySuggestion = (
  hass: HomeAssistant,
  entityId: string,
): CustomCardSuggestion[] | null => {
  const entity = hass.entities[entityId];
  if (
    !entity?.device_id ||
    !PI_HOLE_PLATFORMS.includes(entity.platform ?? '')
  ) {
    return null;
  }

  return [
    {
      label: 'Pi-hole',
      config: { type: 'custom:pi-hole', device_id: entity.device_id },
    },
  ];
};
