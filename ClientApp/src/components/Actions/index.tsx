import { useNavigate } from 'react-router';
import {
  Button,
  Menu,
  MenuItem,
  MenuTrigger,
  Popover,
  RouterProvider,
} from 'react-aria-components';

export interface DropdownActionItem {
  /** Stable business action identifier. */
  action: string;
  /** Visible action name. */
  text: string;
  /** Optional client route opened by this action. */
  route?: string;
  /** Runs when the action is activated by pointer, keyboard, or assistive technology. */
  onClick?: () => void;
}

export interface ActionsProps {
  /** Identifier appended to the menu trigger's DOM id. */
  id?: string;
  /** Renders the menu trigger as an icon when set to `icon`. */
  as?: 'icon';
  /** Actions displayed in the menu. */
  dropDownActions: DropdownActionItem[];
  /** Fallback click handler used when an action has no own handler. */
  onItemClick?: () => void;
  /** Visual variant applied to the menu trigger. */
  variant?: string;
  /** Additional classes applied to the menu container. */
  containerClassName?: string;
  /** Additional classes applied to the menu trigger. */
  className?: string;
  /** Aligns the menu to the start or end edge of the trigger. */
  align?: 'start' | 'end';
  /** Visible label for the menu trigger. */
  buttonTitle?: string;
  /** Extra visually hidden text appended to the trigger's accessible name. */
  buttonAriaTitle?: string;
}

interface ActionMenuItemProps {
  id: string;
  item: DropdownActionItem;
  onItemClick?: ActionsProps['onItemClick'];
}

const ActionMenuItem = ({
  id,
  item,
  onItemClick,
}: Readonly<ActionMenuItemProps>) => {
  const handleAction = () => {
    (item.onClick ?? onItemClick)?.();
  };

  return (
    <MenuItem
      id={id}
      textValue={item.text}
      {...(item.route === undefined ? {} : { href: item.route })}
      onAction={handleAction}
      className='actions-menu__item'
    >
      {item.text}
    </MenuItem>
  );
};

/** Displays a keyboard-accessible menu of navigation and button actions. */
const Actions = (props: Readonly<ActionsProps>) => {
  const {
    id,
    as,
    dropDownActions,
    onItemClick,
    variant = 'flat',
    containerClassName = '',
    className = '',
    align,
    buttonTitle = 'Actions',
    buttonAriaTitle = '',
  } = props;
  const navigate = useNavigate();
  const triggerAccessibleName = [buttonTitle, buttonAriaTitle]
    .filter(Boolean)
    .join(' ');

  return (
    <RouterProvider
      navigate={(path) => {
        void navigate(path);
      }}
    >
      <MenuTrigger>
        <Button
          {...(id === undefined ? {} : { id: `actions-dropdown-button-${id}` })}
          className={`actions-menu__trigger btn-${variant} ${as === 'icon' ? 'dropdown-toggle-none actions-icon' : ''} ${className}`}
          aria-label={triggerAccessibleName}
        >
          {as === 'icon' ? (
            <>
              <i className='icon-ellipsis' aria-hidden='true' />
              <span className='visually-hidden'>{buttonTitle}</span>
              <span className='visually-hidden'>{buttonAriaTitle}</span>
            </>
          ) : (
            <>
              <span>{buttonTitle}</span>
              <span className='visually-hidden'>{buttonAriaTitle}</span>
            </>
          )}
        </Button>
        <Popover
          placement={align === 'end' ? 'bottom end' : 'bottom start'}
          className={`actions-menu__popover ${containerClassName}`}
        >
          <Menu aria-label={triggerAccessibleName}>
            {dropDownActions.map((item) => (
              <ActionMenuItem
                key={`${item.action}-${item.route ?? item.text}`}
                id={`${item.action}-${item.route ?? item.text}`}
                item={item}
                onItemClick={onItemClick}
              />
            ))}
          </Menu>
        </Popover>
      </MenuTrigger>
    </RouterProvider>
  );
};

export default Actions;
