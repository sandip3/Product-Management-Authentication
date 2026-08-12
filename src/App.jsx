import { useEffect } from 'react';
import { useDispatch } from 'react-redux';

import Navbar from './Components/Navbar';
import Main_router from './Router/Main_router';

import { currentUser } from './Features/Users/UserAction';
import { asyncLoadProduct } from './Features/Products/ProductAction';
import { asyncLoadCart } from './Features/Cart/CartActions';

const App = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(currentUser());
    dispatch(asyncLoadProduct());
    dispatch(asyncLoadCart());
  }, []);

  return (
    <>
      <div className="min-h-screen md:px-[6vw] ">
        <Navbar />

        <Main_router />
      </div>
    </>
  );
};

export default App;
