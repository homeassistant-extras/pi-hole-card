import { getEntitySuggestion } from '@delegates/utils/entity-suggestion';
import type { HomeAssistant } from '@homeassistant-extras/hass/types';
import { expect } from 'chai';

describe('entity-suggestion.ts', () => {
  const mockHass = {
    entities: {
      'sensor.pi_hole_v6_queries': {
        entity_id: 'sensor.pi_hole_v6_queries',
        device_id: 'pihole_v6_device',
        platform: 'pi_hole_v6',
      },
      'switch.pi_hole_official': {
        entity_id: 'switch.pi_hole_official',
        device_id: 'pihole_official_device',
        platform: 'pi_hole',
      },
      'sensor.pi_hole_no_device': {
        entity_id: 'sensor.pi_hole_no_device',
        platform: 'pi_hole_v6',
      },
      'light.kitchen': {
        entity_id: 'light.kitchen',
        device_id: 'kitchen_device',
        platform: 'hue',
      },
    },
  } as unknown as HomeAssistant;

  it('suggests the card for the device of a Pi-hole entity (both integrations)', () => {
    expect(
      getEntitySuggestion(mockHass, 'sensor.pi_hole_v6_queries'),
    ).to.deep.equal([
      {
        label: 'Pi-hole',
        config: { type: 'custom:pi-hole', device_id: 'pihole_v6_device' },
      },
    ]);
    expect(
      getEntitySuggestion(mockHass, 'switch.pi_hole_official')?.[0]?.config,
    ).to.deep.equal({
      type: 'custom:pi-hole',
      device_id: 'pihole_official_device',
    });
  });

  it('returns null for unknown, deviceless, or non-Pi-hole entities', () => {
    expect(getEntitySuggestion(mockHass, 'sensor.missing')).to.be.null;
    expect(getEntitySuggestion(mockHass, 'sensor.pi_hole_no_device')).to.be
      .null;
    expect(getEntitySuggestion(mockHass, 'light.kitchen')).to.be.null;
  });
});
