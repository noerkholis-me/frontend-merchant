import axios from 'axios'

export const uploadImage = async (body: any, typeUpload: any) => {
    const config = {
        headers: {
            api_key: `${process.env.REACT_APP_API_KEY}`
        }
    };
    let response = await axios.post(`${process.env.REACT_APP_API_URL}/images/${typeUpload}/upload`, body, config)

    return response;
}