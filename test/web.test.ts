import { describe, it, expect } from 'vitest';
import { ShelfCameraWeb } from '../src/web';

const unimplemented = { code: 'UNIMPLEMENTED' };

describe('ShelfCameraWeb stub', () => {
  const plugin = new ShelfCameraWeb();

  it('throws unimplemented on start()', async () => {
    await expect(plugin.start({})).rejects.toMatchObject(unimplemented);
  });

  it('throws unimplemented on stop()', async () => {
    await expect(plugin.stop()).rejects.toMatchObject(unimplemented);
  });

  it('throws unimplemented on beginPanorama()', async () => {
    await expect(
      plugin.beginPanorama({ sessionId: 'test', mode: 'manual' }),
    ).rejects.toMatchObject(unimplemented);
  });

  it('throws unimplemented on commitPanorama()', async () => {
    await expect(plugin.commitPanorama({ sessionId: 'test' })).rejects.toMatchObject(
      unimplemented,
    );
  });

  it('throws unimplemented on getDeviceTier()', async () => {
    await expect(plugin.getDeviceTier()).rejects.toMatchObject(unimplemented);
  });
});
