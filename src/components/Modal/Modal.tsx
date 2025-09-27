import React from 'react';
import { Modal as AntdModal } from 'antd';
import type { ModalProps } from './index.d';
import './index.less';



const Modal: React.FC<ModalProps> = (props) => {
  const {
    className = '',
    open = false,
    title,
    okText = '确定',
    cancelText = '取消',
    confirmLoading = false,
    maskClosable = true,
    closable = true,
    width = 520,
    footer,
    onOk,
    onCancel,
    children,
    ...restProps
  } = props;

  return (
    <AntdModal
      className={`custom-modal ${className}`}
      open={open}
      title={title}
      okText={okText}
      cancelText={cancelText}
      confirmLoading={confirmLoading}
      maskClosable={maskClosable}
      closable={closable}
      width={width}
      footer={footer}
      onOk={onOk}
      onCancel={onCancel}
      {...restProps}
    >
      {children}
    </AntdModal>
  );
};

export default Modal;