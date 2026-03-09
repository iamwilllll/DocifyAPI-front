import axios from 'axios';

const res = await axios.get('/configuration_documentation_csm');
console.log(res.data.routePath);

export const api = axios.create({
    baseURL: `${res.data.routePath}`,
    headers: {
        'Content-Type': 'application/json',
    },
});
