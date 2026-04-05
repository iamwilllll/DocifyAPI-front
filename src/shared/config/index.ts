import axios from 'axios';

const developmentUrl = import.meta.env.VITE_DevelopmentUrl;
const isDevMode = import.meta.env.VITE_DevelopmentMode === 'development';

let base = '';
if (isDevMode) base = developmentUrl;

const res = await axios.get(`${base}/configuration_documentation_csm`);

export const { routePath, mode, title } = res.data;
const api = axios.create({ baseURL: `${base}${routePath}/` });

export { developmentUrl, isDevMode, base, api };
