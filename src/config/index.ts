import axios from 'axios';

export const isDevMode = import.meta.env.VITE_DevelopmentMode === 'development';
export const developmentUrl = import.meta.env.VITE_DevelopmentUrl;

const res = await axios.get(`${isDevMode ? developmentUrl : ''}/configuration_documentation_csm`);
export const routePath = res.data.routePath;

export const api = axios.create({
    baseURL: `${isDevMode ? developmentUrl : ''}/${routePath}`,
    headers: {
        'Content-Type': 'application/json',
    },
});
