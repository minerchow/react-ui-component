import { ButtonProps as AntdButtonProps } from 'antd';

export interface ButtonProps extends AntdButtonProps {
  /** 自定义类名 */
  className?: string;
  /** 按钮类型 */
  type?: 'primary' | 'default' | 'dashed' | 'text' | 'link';
  /** 按钮尺寸 */
  size?: 'large' | 'middle' | 'small';
  /** 是否禁用 */
  disabled?: boolean;
  /** 点击事件 */
  onClick?: React.MouseEventHandler<HTMLElement>;
  /** 子元素 */
  children?: React.ReactNode;
}