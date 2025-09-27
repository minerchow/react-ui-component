import { CardProps as AntdCardProps } from 'antd';
export interface CardProps extends AntdCardProps {
  /** 自定义类名 */
  className?: string;
  /** 卡片标题 */
  title?: React.ReactNode;
  /** 是否有边框 */
  bordered?: boolean;
  /** 鼠标移过时可浮起 */
  hoverable?: boolean;
  /** 卡片尺寸 */
  size?: 'default' | 'small';
  /** 卡片内容区域的样式 */
  bodyStyle?: React.CSSProperties;
  /** 子元素 */
  children?: React.ReactNode;
}