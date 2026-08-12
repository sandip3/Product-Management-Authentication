import { toast } from 'react-toastify';
import instance from '../../Utils/AxiosConfig';
import { loadUser } from './UserSlice';

export const asyncRegisterUser = user => async () => {
  try {
    let getUser = await instance.post('/users', user);
    toast.success('Account Created Succssfully !!');
  } catch (error) {
    toast.error(error);
  }
};

export const asyncLoginUser = user => async dispatch => {
  try {
    let getUser = await instance.get(`/users?email=${user.email}`);
    let temp_user = getUser.data[0];

    if (temp_user && user.password === temp_user.password) {
      toast.success('Login Succssfully !!');
      localStorage.setItem('user', JSON.stringify(temp_user));

      dispatch(loadUser(temp_user));

      return temp_user;
    } else {
      toast.error('Wrong Password !!');
      return null;
    }
  } catch (error) {
    toast.error(error);
    return null;
  }
};

export const LogoutUser = () => dispatch => {
  try {
    toast.info('Logout Succssfully !!');
    localStorage.removeItem('user');
    dispatch(loadUser(null));
  } catch (error) {
    console.log(error);
  }
};

export const currentUser = () => dispatch => {
  try {
    let user = JSON.parse(localStorage.getItem('user'));

    if (user) {
      dispatch(loadUser(user));

      console.group()
      console.info('User Login !!');
      console.info(`Welcome ${user.username} !!`);
      console.groupEnd()
    } else {
      console.error('User not Loged in !!');
    }
  } catch (error) {
    console.log(error);
  }
};
