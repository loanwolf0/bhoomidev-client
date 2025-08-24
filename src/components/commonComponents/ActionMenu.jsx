import React, { useState, useRef, useEffect } from 'react';
import PropTypes from 'prop-types';
import { NavLink } from 'react-router-dom';
import {
  Button,
  Menu,
  MenuItem,
  IconButton,
  ListItemIcon,
  ListItemText,
  Box,
  styled
} from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';

// Styled components using MUI's styling system
const StyledIconButton = styled(IconButton)(({ theme }) => ({
  padding: theme.spacing(0.5),
  '&:hover': {
    backgroundColor: theme.palette.action.hover,
  }
}));

const StyledMenuItem = styled(MenuItem)(({ theme }) => ({
  padding: theme.spacing(1, 2),
  minWidth: '150px',
  '& .MuiListItemIcon-root': {
    minWidth: '36px',
    color: theme.palette.text.primary
  },
  '&:hover': {
    backgroundColor: theme.palette.action.hover,
  }
}));

const StyledNavLink = styled(NavLink)(({ theme }) => ({
  textDecoration: 'none',
  color: theme.palette.text.primary,
  display: 'flex',
  alignItems: 'center',
  padding: theme.spacing(1, 2),
  width: '100%',
  '&:hover': {
    backgroundColor: theme.palette.action.hover,
  }
}));

const ActionMenu = ({ item, actions = [] }) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const isOpen = Boolean(anchorEl);

  // Filter out actions that should be hidden (where hidden is true)
  const visibleActions = actions.filter(action => !action.hidden);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  if (!item || !Array.isArray(visibleActions) || visibleActions.length === 0) return null;

  return (
    <Box>
      <StyledIconButton
        onClick={handleClick}
        title="Actions"
        size="small"
      >
        <MoreVertIcon fontSize="small" />
      </StyledIconButton>
      
      <Menu
        anchorEl={anchorEl}
        open={isOpen}
        onClose={handleClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
        PaperProps={{
          elevation: 3,
          sx: {
            overflow: 'visible',
            mt: 0.5,
            minWidth: '180px',
            '&:before': {
              content: '""',
              display: 'block',
              position: 'absolute',
              top: 0,
              right: 14,
              width: 10,
              height: 10,
              bgcolor: 'background.paper',
              transform: 'translateY(-50%) rotate(45deg)',
              zIndex: 0,
            },
          },
        }}
      >
        {visibleActions.map((action, index) => (
          action && (
            action.navLink ? (
              <StyledMenuItem key={index} onClick={handleClose}>
                <StyledNavLink
                  to={action.navLink(item)}
                >
                  {action.icon && <i className={`${action.icon} me-2`}></i>}
                  {action.label}
                </StyledNavLink>
              </StyledMenuItem>
            ) : (
              <StyledMenuItem 
                key={index} 
                onClick={() => {
                  action.handler?.(item);
                  handleClose();
                }}
                disabled={action.disabled}
              >
                {action.icon && (
                  <ListItemIcon>
                    <i className={action.icon}></i>
                  </ListItemIcon>
                )}
                <ListItemText>{action.label}</ListItemText>
              </StyledMenuItem>
            )
          )
        ))}
      </Menu>
    </Box>
  );
};

ActionMenu.propTypes = {
  item: PropTypes.object,
  actions: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string,
      icon: PropTypes.string,
      handler: PropTypes.func,
      navLink: PropTypes.func,
      disabled: PropTypes.bool,
      hidden: PropTypes.bool,
    })
  ),
};

export default ActionMenu;