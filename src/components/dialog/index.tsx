import React from 'react'
import { styled } from '@mui/material/styles'
import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import MuiDialogTitle from '@mui/material/DialogTitle'
import MuiDialogContent from '@mui/material/DialogContent'
import MuiDialogActions from '@mui/material/DialogActions'
import IconButton from '@mui/material/IconButton'
import CloseIcon from '@mui/icons-material/Close'
import Typography from '@mui/material/Typography'

interface DialogTitleProps {
  children: React.ReactNode
  onClose?: () => void
}

const StyledDialogTitle = styled(MuiDialogTitle)(({ theme }) => ({
  margin: 0,
  padding: theme.spacing(2),
  userSelect: 'none',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between'
}))

const StyledIconButton = styled(IconButton)(({ theme }) => ({
  position: 'absolute',
  right: theme.spacing(1),
  top: theme.spacing(1),
  color: theme.palette.grey[500]
}))

const DialogTitle: React.FC<DialogTitleProps> = ({ children, onClose, ...other }) => {
  return (
    <StyledDialogTitle {...other}>
      <Typography variant="h6">{children}</Typography>
      {onClose ? (
        <StyledIconButton aria-label="close" onClick={onClose}>
          <CloseIcon />
        </StyledIconButton>
      ) : null}
    </StyledDialogTitle>
  )
}

const DialogContent = styled(MuiDialogContent)(({ theme }) => ({
  padding: theme.spacing(2)
}))

const DialogActions = styled(MuiDialogActions)(({ theme }) => ({
  margin: 0,
  padding: theme.spacing(1)
}))

interface CustomDialogProps {
  open: boolean
  handleClose: () => void
  handleSave: () => void
  title: string
  children: React.ReactNode
  buttonText?: string
}

const CustomDialog: React.FC<CustomDialogProps> = ({
  open,
  handleClose,
  title,
  children,
  handleSave,
  buttonText
}: CustomDialogProps) => {
  return (
    <div>
      <Dialog onClose={handleClose} aria-labelledby="customized-dialog-title" open={open}>
        <DialogTitle onClose={handleClose}>{title}</DialogTitle>
        <DialogContent dividers>{children}</DialogContent>
        <DialogActions>
          <Button autoFocus onClick={handleSave} color="primary">
            {buttonText ? buttonText : 'Save changes'}
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  )
}

export default CustomDialog
