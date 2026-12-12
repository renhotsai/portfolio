import { describe, it, expect, vi, beforeEach } from 'vitest';

const send = vi.hoisted(() => vi.fn());
vi.mock('resend', () => ({ Resend: class { emails = { send }; } }));

import { POST } from '../route';

const req = (body: unknown) =>
  ({ json: async () => body }) as unknown as Parameters<typeof POST>[0];
const ok = { name: 'Ann', email: 'ann@example.com', message: 'hi' };

beforeEach(() => {
  send.mockReset();
  vi.spyOn(console, 'log').mockImplementation(() => {});
  vi.spyOn(console, 'warn').mockImplementation(() => {});
  vi.spyOn(console, 'error').mockImplementation(() => {});
});

describe('POST /api/contact', () => {
  it('400 on missing fields', async () => {
    expect((await POST(req({ name: 'a' }))).status).toBe(400);
    expect(send).not.toHaveBeenCalled();
  });
  it('400 on bad email', async () => {
    expect((await POST(req({ ...ok, email: 'nope' }))).status).toBe(400);
  });
  it('200 and sends two emails', async () => {
    send.mockResolvedValue({ data: { id: '1' }, error: null });
    expect((await POST(req(ok))).status).toBe(200);
    expect(send).toHaveBeenCalledTimes(2);
  });
  it('500 and error log when Resend returns an error (previously reported 200)', async () => {
    send.mockResolvedValue({ data: null, error: { message: 'bad key' } });
    expect((await POST(req(ok))).status).toBe(500);
    expect(console.error).toHaveBeenCalled();
  });
  it('400 on malformed JSON', async () => {
    const bad = { json: async () => { throw new SyntaxError('x'); } } as unknown as Parameters<typeof POST>[0];
    expect((await POST(bad)).status).toBe(400);
  });
  it('200 when only the confirmation email throws', async () => {
    send.mockResolvedValueOnce({ data: { id: '1' }, error: null }).mockRejectedValueOnce(new Error('net'));
    expect((await POST(req(ok))).status).toBe(200);
  });
  it('500 on thrown exception, logs stack', async () => {
    send.mockRejectedValue(new Error('net'));
    expect((await POST(req(ok))).status).toBe(500);
    expect(String((console.error as unknown as { mock: { calls: string[][] } }).mock.calls[0][0])).toContain('stack');
  });
});
