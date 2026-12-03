import { Button, Dialog, Typography } from "@mui/material"
import { type FC, useEffect, useState } from "react"

import { getLegacy, legacyPaths } from "../utils/legacy"
import BrainImage from "../images/brain.svg"
import { Image } from "../components"

const WARNING_INTERVAL_MS = 60 * 60 * 1000

export interface ScreenTimeDialogProps {
  firstWarningInMs: number
}

/** Reminds a logged-in user to take a screen break, every hour. */
const ScreenTimeDialog: FC<ScreenTimeDialogProps> = ({ firstWarningInMs }) => {
  const [open, setOpen] = useState(false)
  // A new object each time, so the same delay can be scheduled again.
  const [nextWarning, setNextWarning] = useState({ inMs: firstWarningInMs })

  useEffect(() => {
    const timeout = setTimeout(() => setOpen(true), nextWarning.inMs)
    return () => clearTimeout(timeout)
  }, [nextWarning])

  const carryOn = () => {
    setOpen(false)
    void getLegacy(legacyPaths.resetScreentimeWarning)
    setNextWarning({ inMs: WARNING_INTERVAL_MS })
  }

  return (
    <Dialog open={open} maxWidth="sm">
      <Image src={BrainImage} alt="brain" maxWidth={100} marginY={3} />
      <Typography variant="h5" textAlign="center">
        Time for a break?
      </Typography>
      <Typography textAlign="center">
        You have been using the Code for Life website for a while. Remember to
        take regular screen breaks to recharge those brain cells!
      </Typography>
      <Button onClick={carryOn} autoFocus>
        Continue
      </Button>
    </Dialog>
  )
}

export default ScreenTimeDialog
