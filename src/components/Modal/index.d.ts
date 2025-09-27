import { ModalProps as AntdModalProps } from 'antd';
export interface ModalProps extends AntdModalProps {
  /** 自定义类名 */
  className?: string;
  /** 是否可见 */
  open?: boolean;
  /** 标题 */
  title?: React.ReactNode;
  /** 确认按钮文字 */
  okText?: React.ReactNode;
  /** 取消按钮文字 */
  cancelText?: React.ReactNode;
  /** 确认按钮加载状态 */
  confirmLoading?: boolean;
  /** 点击遮罩层是否允许关闭 */
  maskClosable?: boolean;
  /** 是否显示右上角的关闭按钮 */
  closable?: boolean;
  /** 宽度 */
  width?: string | number;
  /** 底部内容 */
  footer?: React.ReactNode;
  /** 点击确定回调 */
  onOk?: (e: React.MouseEvent<HTMLElement>) => void;
  /** 点击取消回调 */
  onCancel?: (e: React.MouseEvent<HTMLElement>) => void;
  /** 子元素 */
  children?: React.ReactNode;
}