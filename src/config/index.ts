import axios from 'axios';

export const developmentUrl = import.meta.env.VITE_DevelopmentUrl;
export const isDevMode = import.meta.env.VITE_DevelopmentMode === 'development';
let base = '';

if (isDevMode) {
    base = developmentUrl;
}

const res = await axios.get(`${base}/configuration_documentation_csm`);
export const { routePath, mode } = res.data;

export const api = axios.create({ baseURL: `${base}${routePath}/` });
