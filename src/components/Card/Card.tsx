import React from 'react';
import { Card as AntdCard } from 'antd';
import type { CardProps } from './index';
import './index.less';



const Card: React.FC<CardProps> = (props) => {
  const { 
    className = '',
    title,
    bordered = true,
    hoverable = false,
    size = 'default',
    bodyStyle,
    children,
    ...restProps 
  } = props;

  return (
    <AntdCard
      className={`custom-card ${className}`}
      title={title}
      bordered={bordered}
      hoverable={hoverable}
      size={size}
      bodyStyle={bodyStyle}
      {...restProps}
    >
      {children}
    </AntdCard>
  );
};

export default Card;