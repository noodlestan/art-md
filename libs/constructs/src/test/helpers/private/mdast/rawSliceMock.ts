/**
 * @mocks rawSlice() from `src/private/mdast`
 */

import { vi } from 'vitest';

export const rawSliceMock = (returnValue: string = ''): { rawSlice: ReturnType<typeof vi.fn> } => ({
	rawSlice: vi.fn(() => returnValue),
});
