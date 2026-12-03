import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from "@mui/material"
import { type FC, type ReactNode } from "react"
// The package has no app store of its own, so no pre-typed hooks.
// eslint-disable-next-line @typescript-eslint/no-restricted-imports
import { useDispatch, useSelector } from "react-redux"

import {
  type ApiError,
  clearApiError,
  selectApiError,
} from "../slices/apiStatus"
import {
  type LegacyUserType,
  legacyPaths,
  navigateToLegacy,
} from "../utils/legacy"

const MESSAGES: Record<ApiError, { title: string; text: string }> = {
  sessionExpired: {
    title: "You've been logged out",
    text: "You've been logged out, so we couldn't do that. Log in again to carry on.",
  },
  forbidden: {
    title: "You can't do that",
    text: "You don't have permission to do that.",
  },
  server: {
    title: "Something went wrong",
    text: "We couldn't reach Code for Life just now. Please try again in a moment.",
  },
}

export interface ApiErrorDialogProps {
  /**
   * The type of user who was logged in when the page loaded, if any. When
   * their session expires, "Log in" takes them to that type's login page (or
   * to the home page, if unknown).
   */
  userType?: LegacyUserType
}

/**
 * Tells the user about API errors they need to know about (see
 * `apiStatusMiddleware`). When their session has expired, it offers to take
 * them to the login page.
 *
 * Requires `apiStatusSlice` and `apiStatusMiddleware` in the app's store.
 */
const ApiErrorDialog: FC<ApiErrorDialogProps> = ({ userType }) => {
  const dispatch = useDispatch()
  const error = useSelector(selectApiError)

  if (!error) return null
  const { title, text } = MESSAGES[error]
  const close = () => dispatch(clearApiError())

  let actions: ReactNode = <Button onClick={close}>Close</Button>
  if (error === "sessionExpired") {
    actions = (
      <>
        <Button variant="text" onClick={close}>
          Close
        </Button>
        <Button
          onClick={() =>
            navigateToLegacy(
              userType ? legacyPaths.login[userType] : legacyPaths.home,
            )
          }
        >
          Log in
        </Button>
      </>
    )
  }

  return (
    <Dialog open onClose={close}>
      <DialogTitle>{title}</DialogTitle>
      <DialogContent>
        <DialogContentText>{text}</DialogContentText>
      </DialogContent>
      <DialogActions>{actions}</DialogActions>
    </Dialog>
  )
}

export default ApiErrorDialog
