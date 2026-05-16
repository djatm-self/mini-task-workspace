import type { AxiosAdapter, AxiosResponse, InternalAxiosRequestConfig } from 'axios';
import { request } from '../../api/request';
import type { LoginParams, LoginResponse } from './types';

const sleep = (ms = 500) => new Promise((resolve) => window.setTimeout(resolve, ms));

function mockResponse<T>(config: InternalAxiosRequestConfig, data: T): AxiosResponse<T> {
  return {
    data,
    status: 200,
    statusText: 'OK',
    headers: {},
    config,
  };
}

// 登录模块 API：只描述 auth 业务请求，不关心页面跳转或 store 写入。
export async function mockLogin(params: LoginParams) {
  const adapter: AxiosAdapter = async (config) => {
    await sleep();

    return mockResponse<LoginResponse>(config, {
      token: `mock-token-${params.username || 'guest'}`,
      user: {
        id: 'u_1001',
        name: params.username || 'Demo User',
        email: `${params.username || 'demo'}@task.local`,
        role: 'admin',
      },
    });
  };

  const response = await request.post<LoginResponse>('/auth/login', params, { adapter });
  return response.data;
}
