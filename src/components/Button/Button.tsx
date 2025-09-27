import React from 'react';
import { Button as AntdButton } from 'antd';
import './index.less';
import type { ButtonProps } from './index';

const Button: React.FC<ButtonProps> = (props) => {
  const { 
    className = '', 
    type = 'default', 
    size = 'middle', 
    disabled = false,
    onClick,
    children,
    ...restProps 
  } = props;

  return (
    <AntdButton
      className={`custom-button ${className}`}
      type={type}
      size={size}
      disabled={disabled}
      onClick={onClick}
      {...restProps}
    >
      {children}
    </AntdButton>
  );
};

export default Button;