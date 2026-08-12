import { toast } from 'react-toastify';
import instance from '../../Utils/AxiosConfig';
import { loadCart } from './CartSlice';

export const asyncLoadCart = () => async dispatch => {
  try {
    let { data } = await instance.get(`/carts`);
    dispatch(loadCart(data));
  } catch (error) {
    toast.error(error);
  }
};

export const asyncAddCart = user => async (dispatch, getState) => {
  try {
    await instance.post(`/products`, user);
    // toast.info('Logout Succssfully !!');

    dispatch(asyncLoadCart());
  } catch (error) {
    toast.error(error);
  }
};
