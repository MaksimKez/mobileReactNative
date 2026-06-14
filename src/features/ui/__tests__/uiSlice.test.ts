import uiReducer, {
  clearGlobalError,
  setGlobalError,
  setOnlineStatus,
  setPendingSync,
} from '@/features/ui/uiSlice';

describe('uiSlice', () => {
  it('tracks online status', () => {
    const state = uiReducer(undefined, setOnlineStatus(false));
    expect(state.isOnline).toBe(false);
  });

  it('tracks pending sync flag', () => {
    const state = uiReducer(undefined, setPendingSync(true));
    expect(state.pendingSync).toBe(true);
  });

  it('sets and clears global error', () => {
    const withError = uiReducer(undefined, setGlobalError('Oops'));
    expect(withError.globalError).toBe('Oops');

    const cleared = uiReducer(withError, clearGlobalError());
    expect(cleared.globalError).toBeNull();
  });
});
