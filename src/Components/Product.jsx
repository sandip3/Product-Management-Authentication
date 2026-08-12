import { RiHeart3Fill, RiHeartLine, RiShoppingCart2Line } from '@remixicon/react';
import { Link } from 'react-router-dom';

const Product = ({ product }) => {
  return (
    <>
      <Link
        to={`/product/${product.id}`}
        className="rounded-3xl border-stone-400 border-3 flex flex-col justify-between overflow-hidden hover:scale-105 transition ">
        <div className="relative rounded">
          <img
            className="rounded object-contain w-full bg-stone-200 h-50 p-3"
            src={product.image}
            alt=""
          />

          <RiHeart3Fill
            className="absolute top-1.5 right-1.5 rounded-full p-1 bg-white "
            size={30}
          />
          <RiHeartLine
            className="absolute top-1.5 right-1.5 rounded-full p-1 bg-white "
            size={30}
          />
        </div>

        <div className="px-5 pb-2.5">
          <p className="mt-4 text-sm font-bold">{product.title}</p>
          <p className="text-2xl font-bold my-2">₹ {product.price}</p>
          <button className="flex justify-center items-center w-full py-2.5 text-2xl font-bold border-3 border-stone-400 rounded-2xl hover:text-white hover:bg-black hover:border-white active:scale-90">
            <RiShoppingCart2Line /> Add To Cart
          </button>
        </div>
      </Link>
    </>
  );
};

export default Product;
