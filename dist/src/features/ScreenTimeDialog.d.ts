import { FC } from 'react';
export interface ScreenTimeDialogProps {
    firstWarningInMs: number;
}
/** Reminds a logged-in user to take a screen break, every hour. */
declare const ScreenTimeDialog: FC<ScreenTimeDialogProps>;
export default ScreenTimeDialog;
