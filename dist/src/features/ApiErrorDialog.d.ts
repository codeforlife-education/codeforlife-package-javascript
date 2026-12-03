import { FC } from 'react';
import { LegacyUserType } from '../utils/legacy';
export interface ApiErrorDialogProps {
    /**
     * The type of user who was logged in when the page loaded, if any. When
     * their session expires, "Log in" takes them to that type's login page (or
     * to the home page, if unknown).
     */
    userType?: LegacyUserType;
}
/**
 * Tells the user about API errors they need to know about (see
 * `apiStatusMiddleware`). When their session has expired, it offers to take
 * them to the login page.
 *
 * Requires `apiStatusSlice` and `apiStatusMiddleware` in the app's store.
 */
declare const ApiErrorDialog: FC<ApiErrorDialogProps>;
export default ApiErrorDialog;
