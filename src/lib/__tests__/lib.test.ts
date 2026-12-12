import { describe, it, expect, vi, afterEach } from 'vitest';
import { escapeHtml } from '../html';
import { log, errorFields } from '../logger';
import { getContactEmailTemplate, getConfirmationEmailTemplate } from '../email-templates';

afterEach(() => vi.restoreAllMocks());

describe('escapeHtml', () => {
  it('escapes tags and quotes', () => {
    expect(escapeHtml(`<a href="x">&'</a>`)).not.toMatch(/[<>"']/);
  });
});

describe('email templates', () => {
  it('escape user input', () => {
    const html = getContactEmailTemplate({ name: '<b>n</b>', email: 'a@b.co', message: '<script>x</script>' });
    expect(html).not.toContain('<script>x');
    expect(html).not.toContain('<b>n</b>');
    expect(getConfirmationEmailTemplate({ name: '<i>' })).not.toContain('Hi <i>');
  });
});

describe('logger', () => {
  it('writes one JSON line with level', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    log('error', 'boom', { requestId: 'r1' });
    expect(JSON.parse(spy.mock.calls[0][0])).toEqual({ level: 'error', msg: 'boom', requestId: 'r1' });
  });
  it('errorFields keeps stack', () => {
    expect(errorFields(new Error('x')).stack).toContain('Error: x');
    expect(errorFields('s')).toEqual({ error: 's' });
  });
});
