import { FC } from 'react';
export interface InactiveDialogProps {
    /**
     * Called when the countdown ends, by which time the server will log the
     * user out on their next request. Defaults to going to the legacy home
     * page, which says so in the banner under the site's header.
     */
    onTimeout?: () => void;
}
/**
 * Warns a logged-in user before the server logs them out for being idle, and
 * lets them stay logged in.
 *
 * Requires `apiStatusSlice` and `apiStatusMiddleware` in the app's store.
 */
declare const InactiveDialog: FC<InactiveDialogProps>;
export default InactiveDialog;
