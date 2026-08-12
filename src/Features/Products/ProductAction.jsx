import { toast } from 'react-toastify';
import instance from '../../Utils/AxiosConfig';
import { laodProduct } from './ProductSlice';

export const asyncLoadProduct = () => async dispatch => {
  try {
    let { data } = await instance.get(`/products`);
    dispatch(laodProduct(data));
  } catch (error) {
    toast.error(error);
  }
};

export const asyncCreateProduct = user => async (dispatch, getState) => {
  try {
    await instance.post(`/products`, user);
    dispatch(asyncLoadProduct());
    toast.success('Product Added !!');
  } catch (error) {
    toast.error(error);
  }
};

export const asyncUpdateProduct = (user, id) => async (dispatch, getState) => {
  try {
    await instance.patch(`/products/${id}`, user);
    dispatch(asyncLoadProduct());
    toast.success('Product Updated !!');
  } catch (error) {
    toast.error(error);
  }
};

export const asyncDeleteProduct = (id) => async (dispatch, getState) => {
  try {
    await instance.delete(`/products/${id}`);
    dispatch(asyncLoadProduct());
    toast.success('Product Deleted !!');
  } catch (error) {
    toast.error(error);
  }
};
