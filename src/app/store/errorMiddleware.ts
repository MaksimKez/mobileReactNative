import type { Middleware } from '@reduxjs/toolkit';
import { isRejectedWithValue } from '@reduxjs/toolkit';
import { setGlobalError } from '@/features/ui/uiSlice';
import { getErrorMessage } from '@/shared/utils/error';

export const errorMiddleware: Middleware = (store) => (next) => (action) => {
  const result = next(action);

  if (isRejectedWithValue(action)) {
    const message = getErrorMessage(action.payload);
    store.dispatch(setGlobalError(message));
  } else if (
    typeof action === 'object' &&
    action !== null &&
    'type' in action &&
    typeof action.type === 'string' &&
    action.type.endsWith('/rejected') &&
    'error' in action
  ) {
    const message = getErrorMessage((action as { error?: unknown }).error);
    store.dispatch(setGlobalError(message));
  }

  return result;
};
