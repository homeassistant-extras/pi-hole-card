import { stateActive } from '@homeassistant-extras/hass/common/entity/state_active';
import type { EntityInformation } from '@type/types';
import { type TemplateResult, html } from 'lit';

/**
 * Labels by translation key. Entity names are localized and vary by integration
 * (e.g. "Core-Update verfügbar"), which reads as if an update is available.
 */
const VERSION_LABELS: Record<string, string> = {
  core_update_available: 'Core',
  docker_update_available: 'Docker',
  ftl_update_available: 'FTL',
  web_update_available: 'Web interface',
};

/**
 * Creates a version info item
 * @param entity - The entity information
 * @returns TemplateResult
 */
export const createVersionItem = (
  entity: EntityInformation,
): TemplateResult => {
  const label =
    VERSION_LABELS[entity.translation_key ?? ''] ??
    entity.attributes.friendly_name.replace(' update', '');
  const hasUpdate = stateActive(entity, entity.state);
  const latestVersion = entity.attributes.latest_version;
  const installedVersion = entity.attributes.installed_version;

  return html`
    <div class="version-item ${hasUpdate ? 'update-available' : ''}">
      <span class="version-label">${label}</span>
      <a href="${entity.attributes.release_url}" target="_blank">
        <span class="version-text">
          ${installedVersion}
          ${
            hasUpdate && latestVersion
              ? html`<span class="version-separator"> → </span
                  ><span class="version-latest">${latestVersion}</span>`
              : ''
          }
        </span>
      </a>
    </div>
  `;
};
