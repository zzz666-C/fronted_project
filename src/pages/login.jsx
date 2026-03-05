import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { loginSuccess } from '../store/authSlice';
import DetailModal from '../Layout/Layout/DetailModal';
import CustomForm from '../Layout/Layout/CustomForm';
import { Input, Modal, App } from 'antd'; // 引入 App
import { UserOutlined, LockOutlined, MailOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { authService } from '../services/api';

const Login = ({ open, onCancel }) => {
  const [formType, setFormType] = useState('login'); // 'login' or 'register'
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { message } = App.useApp(); // 使用 useApp hook
  const dispatch = useDispatch();

  const handleFinish = async (values) => {
    setLoading(true);
    try {
      if (formType === 'login') {
        const data = await authService.login(values);//request api
        message.success('登录成功');
        // 保存 access_token，并更新 Redux 状态
        if (data.session && data.session.access_token) {
            dispatch(loginSuccess({//登录成功，更新Redux状态
              token: data.session.access_token,
              refreshToken: data.session.refresh_token,
              user: data.user
            }));
        } else {
            console.error('No access token found in session:', data);
        }
      } else {
        const data = await authService.register(values);
        message.success('注册成功，请检查邮箱进行验证'); // Supabase 默认需要邮箱验证
        console.log('Register success:', data);
      }
      onCancel();
      // navigate('/user'); // 移除跳转，保持当前页面
    } catch (error) {
      message.error(error.message || `${formType === 'login' ? '登录' : '注册'}失败`);
    } finally {
      setLoading(false);
    }
  };

  const formItems = [
    {
      name: 'email',
      label: '邮箱',
      rules: [
        { required: true, message: '请输入邮箱!' },
        { type: 'email', message: '请输入有效的邮箱地址!' }
      ],
      component: <Input prefix={<MailOutlined />} placeholder="请输入邮箱" />,
    },
    {
      name: 'password',
      label: '密码',
      rules: [{ required: true, message: '请输入密码!' }],
      component: <Input.Password prefix={<LockOutlined />} placeholder="请输入密码" />,
    },
  ];

  return (
    <Modal
      open={open}
      onCancel={onCancel}
      footer={null}
      width={400}
      centered
      destroyOnHidden
    >
      <div style={{ textAlign: 'center', marginBottom: '24px' }}>
        <h2>{formType === 'login' ? '登录' : '注册'}</h2>
      </div>

      <CustomForm
        items={formItems}
        onFinish={handleFinish}
        submitText={loading ? '提交中...' : (formType === 'login' ? '登录' : '注册')}
      />

      <div style={{ textAlign: 'center', marginTop: '16px' }}>
        <a onClick={() => setFormType(formType === 'login' ? 'register' : 'login')}>
          {formType === 'login' ? '没有账号？去注册' : '已有账号？去登录'}
        </a>
      </div>
    </Modal>
  );
};

export default Login;
