import axios from 'axios';

export const postClientsToApi = async data => {
  try {
    const apiUrl = 'http://192.168.1.196:3000/clients/data';

    const response = await axios.post(apiUrl, data, {
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (response.status !== 200) {
      throw new Error('Failed to post data to the API');
    }

    // Data posted successfully to the API
    console.log('Data posted successfully');
    return Promise.resolve();
  } catch (error) {
    console.error(error);
    return Promise.reject(error);
  }
};

export const postDeleteClientsToApi = async data => {
  try {
    const apiUrl = 'http://192.168.1.196:3000/clients/delete';

    const response = await axios.post(apiUrl, data, {
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (response.status !== 200) {
      throw new Error('Failed to post data to the API');
    }

    // Data posted successfully to the API
    console.log('Data posted successfully');
    return Promise.resolve();
  } catch (error) {
    console.error(error);
    return Promise.reject(error);
  }
};

export const postUpdateUserToApi = async data => {
  try {
    const apiUrl = 'http://192.168.1.196:3000/clients/updateuser';

    const response = await axios.post(apiUrl, data, {
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (response.status !== 200) {
      throw new Error('Failed to post data to the API');
    }

    // Data posted successfully to the API
    console.log('Data posted successfully');
    return Promise.resolve();
  } catch (error) {
    console.error(error);
    return Promise.reject(error);
  }
};
