import { NavLink } from 'react-router-dom';
import { LogoutUser } from '../Features/Users/UserAction';
import { useDispatch, useSelector } from 'react-redux';
import {
  RiAddLargeLine,
  RiHome4Line,
  RiLoginBoxLine,
  RiLogoutBoxRLine,
  RiShoppingBag3Line,
  RiShoppingCartLine,
} from '@remixicon/react';
import { isAction } from '@reduxjs/toolkit';

const Navbar = () => {
  const dispatch = useDispatch();

  const user = useSelector(state => state.usersReducer.currentUser);
  // console.log(user);

  return (
    <>
      <div className="bg-blue-950 flex justify-between items-center py-4 px-8 mb-5">
        <span className="flex gap-3 flex-col md:flex-row ">
          <NavLink
            className={({ isActive }) =>
              `${isActive ? 'bg-gray-950/50 text-white' : ''} rounded-md px-3 py-2 flex justify-center items-center font-medium text-gray-400
  hover:bg-white/5 hover:text-white`
            }
            to="/">
            <RiHome4Line /> <span className="ml-3">Home</span>
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              `${isActive ? 'bg-gray-950/50 text-white' : ''} rounded-md px-3 py-2 flex justify-center items-center font-medium text-gray-400
  hover:bg-white/5 hover:text-white`
            }
            to="/products">
            <RiShoppingBag3Line />
            <span className="ml-3">Products</span>
          </NavLink>
        </span>

        <span className="flex gap-3 flex-col md:flex-row">
          {/* <NavLink
            className={({ isActive }) =>
              `${isActive ? 'bg-gray-950/50 text-white' : ''} rounded-md px-3 py-2 flex justify-center items-center font-medium text-gray-400
  hover:bg-white/5 hover:text-white`
            }
            to="/cart">
            Cart
          </NavLink> */}

          {user ?
            <>
              {user?.isAdmin && (
                <NavLink
                  className={({ isActive }) =>
                    `${isActive ? 'bg-gray-950/50 text-white' : ''} rounded-md px-3 py-2 flex justify-center items-center font-medium text-gray-400
              hover:bg-white/5 hover:text-white`
                  }
                  to="/admin/create-product">
                  <RiAddLargeLine /> <span className="ml-3">Create Product</span>
                </NavLink>
              )}
              <NavLink
                className={({ isActive }) =>
                  `${isActive ? 'bg-gray-950/50 text-white' : ''} rounded-md px-3 py-2 flex justify-center items-center font-medium text-gray-400
  hover:bg-white/5 hover:text-white`
                }
                to="/cart">
                <RiShoppingCartLine /> <span className="ml-3">Cart</span>
              </NavLink>
              <NavLink
                className={`rounded-md px-3 py-2 flex justify-center items-center font-medium text-gray-400 hover:bg-white/5 hover:text-white`}
                to="/"
                onClick={() => {
                  dispatch(LogoutUser());
                }}>
                <RiLogoutBoxRLine /> <span className="ml-3">Logout</span>
              </NavLink>
            </>
          : <>
              <NavLink
                className={({ isActive }) =>
                  `${isActive ? 'bg-gray-950/50 text-white' : ''} rounded-md px-3 py-2 flex justify-center items-center font-medium text-gray-400
            hover:bg-white/5 hover:text-white`
                }
                to={'/login'}>
                <RiLoginBoxLine /> <span className="ml-3">Login </span>
              </NavLink>
            </>
          }
        </span>
      </div>
    </>
  );
};

export default Navbar;
