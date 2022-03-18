import axios from 'axios';
import useRedux from 'src/redux/useRedux';

const {
    storeState: {
        Auth: { data },
    },
} = useRedux();

const ApiService = () => {
    let instance = axios.create({
        baseURL: process.env.REACT_APP_API_URL,
        headers: {
            api_key: process.env.REACT_APP_API_KEY
        },
    });

    if (data.isAuthenticated) {
        instance.defaults.headers.common['token'] = data.access_token;
    }

    instance.interceptors.response.use(
        res => {
            return res;
        },
        err => {
            if (err.response.status === 401) {
                console.log('Got Error 401')
            }
            if (err.response.status === 503) {
                console.log('Got Error 503')
            }
            if (err.response.status === 500) {
                console.log('Got Error 503')
            }
            return Promise.reject(err);
        },
    );
    return instance;
}

export default ApiService();
