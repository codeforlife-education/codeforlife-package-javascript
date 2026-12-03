import { type FC } from "react"

import InactiveDialog, { type InactiveDialogProps } from "./InactiveDialog"
import ScreenTimeDialog from "./ScreenTimeDialog"

export interface SessionDialogsProps {
  screentimeWarningTimeout: number | null
  /** See `InactiveDialogProps.onTimeout`. */
  onInactiveTimeout?: InactiveDialogProps["onTimeout"]
}

/**
 * Requires `apiStatusSlice` and `apiStatusMiddleware` in the app's store.
 */
const SessionDialogs: FC<SessionDialogsProps> = ({
  screentimeWarningTimeout,
  onInactiveTimeout,
}) => (
  <>
    <InactiveDialog onTimeout={onInactiveTimeout} />
    {screentimeWarningTimeout !== null && (
      <ScreenTimeDialog firstWarningInMs={screentimeWarningTimeout} />
    )}
  </>
)

export default SessionDialogs
