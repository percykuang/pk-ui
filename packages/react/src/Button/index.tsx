import { useCallback } from 'react';

import './style.less';

interface ButtonProps {
  children?: React.ReactNode;
  type?: 'default' | 'primary' | 'dashed' | 'text' | 'link';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  className?: string;
  style?: React.CSSProperties;
  onClick?: (e: React.MouseEvent) => void;
}

export const Button: React.FC<ButtonProps> = ({
  type = 'default',
  size = 'medium',
  disabled = false,
  className,
  style = {},
  children = null,
  onClick = () => {}
}) => {
  const handleClick = useCallback(
    (e: React.MouseEvent) => {
      if (!disabled) {
        // eslint-disable-next-line no-console
        console.log('我被点击了');
        onClick(e);
      }
    },
    [disabled, onClick]
  );

  return (
    <button
      style={style}
      className={`
        dew-button
        dew-button-type-${type}
        dew-button-size-${size}
        ${disabled ? 'dew-button-disabled' : ''}
        ${className ? className : ''}
      `}
      onClick={handleClick}
    >
      <span>{children}</span>
    </button>
  );
};
