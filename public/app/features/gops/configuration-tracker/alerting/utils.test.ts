import { type Receiver } from 'app/plugins/datasource/alertmanager/types';

import { isContactPointReady } from './utils';

describe('isContactPointReady', () => {
  it('should return false when the default contact point is not found', () => {
    const contactPoints: Receiver[] = [
      { name: 'other-contact', grafana_managed_receiver_configs: [] },
    ];
    expect(isContactPointReady('default-contact', contactPoints)).toBe(false);
  });

  it('should return false when the default contact point has no receiver configs', () => {
    const contactPoints: Receiver[] = [
      { name: 'default-contact', grafana_managed_receiver_configs: [] },
    ];
    expect(isContactPointReady('default-contact', contactPoints)).toBe(false);
  });

  it('should return false when only email receiver has default email', () => {
    const contactPoints: Receiver[] = [
      {
        name: 'default-contact',
        grafana_managed_receiver_configs: [
          {
            type: 'email',
            settings: { addresses: '<example@email.com>' },
          },
        ],
      },
    ];
    expect(isContactPointReady('default-contact', contactPoints)).toBe(false);
  });

  it('should return true when email receiver has custom email', () => {
    const contactPoints: Receiver[] = [
      {
        name: 'default-contact',
        grafana_managed_receiver_configs: [
          {
            type: 'email',
            settings: { addresses: 'admin@myorg.com' },
          },
        ],
      },
    ];
    expect(isContactPointReady('default-contact', contactPoints)).toBe(true);
  });

  it('should return true when a non-email receiver is configured', () => {
    const contactPoints: Receiver[] = [
      {
        name: 'default-contact',
        grafana_managed_receiver_configs: [
          {
            type: 'slack',
            settings: { url: 'https://hooks.slack.com/services/xxx' },
          },
        ],
      },
    ];
    expect(isContactPointReady('default-contact', contactPoints)).toBe(true);
  });

  it('should return true when at least one non-email receiver exists alongside default email', () => {
    const contactPoints: Receiver[] = [
      {
        name: 'default-contact',
        grafana_managed_receiver_configs: [
          {
            type: 'email',
            settings: { addresses: '<example@email.com>' },
          },
          {
            type: 'slack',
            settings: { url: 'https://hooks.slack.com/services/xxx' },
          },
        ],
      },
    ];
    expect(isContactPointReady('default-contact', contactPoints)).toBe(true);
  });

  it('should return false when contact points array is empty', () => {
    expect(isContactPointReady('default-contact', [])).toBe(false);
  });

  it('should match the correct contact point by name', () => {
    const contactPoints: Receiver[] = [
      {
        name: 'ready-contact',
        grafana_managed_receiver_configs: [
          { type: 'slack', settings: { url: 'https://hooks.slack.com/services/xxx' } },
        ],
      },
      {
        name: 'default-contact',
        grafana_managed_receiver_configs: [
          { type: 'email', settings: { addresses: '<example@email.com>' } },
        ],
      },
    ];
    expect(isContactPointReady('default-contact', contactPoints)).toBe(false);
    expect(isContactPointReady('ready-contact', contactPoints)).toBe(true);
  });
});
