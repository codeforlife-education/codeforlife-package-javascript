import { Button, Dialog, Typography } from "@mui/material"
import { type FC, useEffect, useState } from "react"
// The package has no app store of its own, so no pre-typed hooks.
// eslint-disable-next-line @typescript-eslint/no-restricted-imports
import { useDispatch, useSelector } from "react-redux"

import { getLegacy, legacyPaths, navigateToLegacy } from "../utils/legacy"
import {
  recordServerRequest,
  selectLastServerRequestAt,
} from "../slices/apiStatus"

// The server logs users out after 30 minutes without a request, so warn them 2
// minutes before, with a countdown.
const WARNING_DELAY_MS = 28 * 60 * 1000
const COUNTDOWN_SECONDS = 2 * 60

export interface InactiveDialogProps {
  /**
   * Called when the countdown ends, by which time the server will log the
   * user out on their next request. Defaults to going to the legacy home
   * page, which says so in the banner under the site's header.
   */
  onTimeout?: () => void
}

/**
 * Warns a logged-in user before the server logs them out for being idle, and
 * lets them stay logged in.
 *
 * Requires `apiStatusSlice` and `apiStatusMiddleware` in the app's store.
 */
const InactiveDialog: FC<InactiveDialogProps> = ({
  onTimeout = () => navigateToLegacy(legacyPaths.home),
}) => {
  const dispatch = useDispatch()
  const lastRequestAt = useSelector(selectLastServerRequestAt)
  // Undefined while the warning is hidden.
  const [secondsLeft, setSecondsLeft] = useState<number>()

  // Show the warning a while after the server last handled a request.
  useEffect(() => {
    setSecondsLeft(undefined)
    if (lastRequestAt === undefined) return

    const timeout = setTimeout(
      () => setSecondsLeft(COUNTDOWN_SECONDS),
      lastRequestAt + WARNING_DELAY_MS - Date.now(),
    )
    return () => clearTimeout(timeout)
  }, [lastRequestAt])

  // Count down to zero, then time out.
  useEffect(() => {
    if (secondsLeft === undefined) return
    if (secondsLeft <= 0) {
      onTimeout()
      return
    }

    const timeout = setTimeout(() => setSecondsLeft(secondsLeft - 1), 1000)
    return () => clearTimeout(timeout)
  }, [secondsLeft]) // eslint-disable-line react-hooks/exhaustive-deps

  const stayLoggedIn = () => {
    setSecondsLeft(undefined)
    void getLegacy(legacyPaths.resetSessionTime).then(() =>
      dispatch(recordServerRequest(Date.now())),
    )
  }

  const minutes = Math.floor((secondsLeft ?? 0) / 60)
  const seconds = String((secondsLeft ?? 0) % 60).padStart(2, "0")

  return (
    <Dialog open={secondsLeft !== undefined && secondsLeft > 0}>
      <Typography variant="h5" textAlign="center">
        Where did you go? 👀
      </Typography>
      <Typography textAlign="center">
        We noticed that you have been inactive for a while. Are you still there?
        For your online safety we will log you out in:
      </Typography>
      <Typography variant="h5" textAlign="center">
        {minutes} min {seconds} secs
      </Typography>
      <Typography textAlign="center">
        You may lose progress unless you continue or save.
      </Typography>
      <Button onClick={stayLoggedIn} autoFocus>
        Wait, I&apos;m still here!
      </Button>
    </Dialog>
  )
}

export default InactiveDialog
