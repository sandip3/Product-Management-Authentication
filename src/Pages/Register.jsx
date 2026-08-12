import { nanoid } from 'nanoid';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { asyncRegisterUser } from '../Features/Users/UserAction';

const Register = () => {
  const {
    handleSubmit,
    reset,
    register,
    formState: { errors },
  } = useForm({});

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const registerHandler = formData => {
    formData.id = nanoid();
    formData.isAdmin = false;

    dispatch(asyncRegisterUser(formData));
    navigate('/login');

    reset();
  };

  return (
    <>
      <div className="flex justify-center items-center md:h-[87vh] ">
        <form
          onSubmit={handleSubmit(registerHandler)}
          className="p-5 md:px-10 md:py-5 flex flex-col items-center border-2 rounded-2xl shadow-2xl">
          <h1 className="md:text-3xl font-bold mb-2">Create your account</h1>
          <p className="md:text-2xl font-medium m-5">
            <i>Join us and get started today.</i>
          </p>

          {(errors.Username || errors.Email || errors.Password) && (
            <p className="bg-rose-300 text-[14px] rounded px-5 py-1.5 my-2 text-cyan-900">
              {errors.Username?.message || errors.Email?.message || errors.Password?.message}
            </p>
          )}

          <span className="flex flex-col ">
            <label
              className="mt-3 font-semibold"
              htmlFor="username">
              Username
            </label>
            <input
              {...register('username', {
                required: 'Username is required',
                minLength: {
                  value: 3,
                  message: 'Username must be at least 3 characters',
                },
              })}
              id="username"
              type="text"
              placeholder="Enter your username"
              className="outline-0 border-b-2 md:text-2xl font-medium"
            />

            <label
              className="mt-3 font-semibold"
              htmlFor="email">
              Email
            </label>
            <input
              {...register('email', {
                required: 'Email is required',
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: 'Please enter a valid email',
                },
              })}
              id="email"
              type="text"
              placeholder="Enter your email"
              className="outline-0 border-b-2 md:text-2xl font-medium"
            />

            <label
              className="mt-3 font-semibold"
              htmlFor="password">
              Password
            </label>
            <input
              {...register('password', {
                required: 'Password is required',
                minLength: {
                  value: 6,
                  message: 'Password must be at least 6 characters',
                },
              })}
              id="password"
              type="text"
              placeholder="Enter your password"
              className="outline-0 border-b-2 md:text-2xl font-medium"
            />
          </span>
          <button
            type="submit"
            className="m-5 px-10 py-2.5 rounded md:text-3xl bg-cyan-900 hover:bg-gray-500 text-white active:scale-90">
            Create Account
          </button>
          <span>
            Already have an account?
            <Link
              className="ml-2 font-bold border-b-2 pb-1"
              to={'/login'}>
              Log in
            </Link>
          </span>
        </form>
      </div>
    </>
  );
};

export default Register;
