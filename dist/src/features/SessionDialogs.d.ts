import { FC } from 'react';
import { InactiveDialogProps } from './InactiveDialog';
export interface SessionDialogsProps {
    screentimeWarningTimeout: number | null;
    /** See `InactiveDialogProps.onTimeout`. */
    onInactiveTimeout?: InactiveDialogProps["onTimeout"];
}
/**
 * Requires `apiStatusSlice` and `apiStatusMiddleware` in the app's store.
 */
declare const SessionDialogs: FC<SessionDialogsProps>;
export default SessionDialogs;
