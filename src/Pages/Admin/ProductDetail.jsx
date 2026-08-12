import {
  RiDeleteBin2Line,
  RiEditLine,
  RiHeart3Fill,
  RiHeartLine,
  RiShoppingCart2Line,
  RiWallet3Line,
} from '@remixicon/react';
import { useState } from 'react';
import { set, useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { asyncDeleteProduct, asyncUpdateProduct } from '../../Features/Products/ProductAction';

const ProductDetail = () => {
  const { id } = useParams();

  const user = useSelector(state => state.usersReducer.currentUser);
  const products = useSelector(state => state.productReducer.Products);
  const product = products.find(data => data.id === id);

  const [update, setUpdate] = useState(false);

  const [quantity, setQuantity] = useState(1);
  const { handleSubmit, reset, register } = useForm({ defaultValues: product });

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const UpdateProductHandler = My_product => {
    console.table(My_product);

    dispatch(asyncUpdateProduct(My_product, id));
    // navigate('/products');

    setUpdate(false);

    reset();
  };

  const daleteProductHandler = () => {
    dispatch(asyncDeleteProduct( id));
    navigate('/products');

  };

  return (
    <>
      <div className="flex flex-col gap-5 p-4">
        {!update && (
          <>
            {product ?
              <>
                <div className="flex flex-col md:flex-row justify-center items-center lg:min-h-[80vh] ">
                  <div className="flex flex-col md:flex-row justify-between items-center gap-5 border-2 p-4 rounded-2xl lx:w-[80%]">
                    <div className="relative w-[60] h-70 md:w-md md:h-138 rounded-2xl bg-stone-200">
                      <img
                        className="rounded object-contain w-[50] md:w-[500] h-full p-3 lg:p-10"
                        src={product.image}
                        alt={product.title}
                      />

                      <RiHeart3Fill
                        className="absolute top-3 right-3 rounded-full p-2 bg-white "
                        size={42}
                      />
                      <RiHeartLine
                        className="absolute top-3 right-3 rounded-full p-2 bg-white "
                        size={42}
                      />
                    </div>

                    <div className="px-3 lg:px-10 lg:w-[60%]">
                      <p className="mt-4 text-4xl font-bold">{product.title}</p>
                      <p className="mt-2 font-medium">{product.category}</p>
                      <p className="text-2xl font-bold my-2">₹ {product.price}</p>
                      <p className="my-2 font-medium text-justify">{product.description}</p>

                      <div className="mt-6">
                        <p className="font-semibold mb-2 text-center">Quantity</p>

                        <div className="flex justify-center items-center gap-4">
                          <button
                            className="px-4 py-2 border rounded"
                            onClick={() => setQuantity(prev => Math.max(1, prev - 1))}>
                            -
                          </button>

                          <span>{quantity}</span>

                          <button
                            className="px-4 py-2 border rounded"
                            onClick={() => setQuantity(prev => prev + 1)}>
                            +
                          </button>
                        </div>
                      </div>

                      <span className="flex flex-col lg:flex-row justify-center items-center mt-5 gap-3 xl:gap-10">
                        <button className="flex justify-center items-center w-full py-3 px-4 xl:text-2xl font-bold rounded-2xl bg-blue-950 text-white hover:text-white hover:bg-black hover:border-white active:scale-90">
                          <RiShoppingCart2Line /> <span className="pl-3">Add To Cart</span>
                        </button>

                        <button className="flex justify-center items-center w-full py-3 px-4 xl:text-2xl font-bold rounded-2xl bg-blue-100 text-blue-950 hover:text-white hover:bg-black hover:border-white active:scale-90">
                          <RiWallet3Line /> <span className="pl-3">Buy Now</span>
                        </button>
                      </span>

                      {user?.isAdmin && (
                        <span className="flex flex-col lg:flex-row justify-center items-center mt-5 gap-3 xl:gap-10">
                          <button
                            className="flex justify-center items-center w-full py-3 px-4 xl:text-2xl font-bold rounded-2xl bg-blue-600 text-white hover:text-black hover:bg-blue-300 active:scale-90"
                            onClick={() => {
                              setUpdate(true);
                            }}>
                            <RiEditLine /> <span className="pl-3">Update Product</span>
                          </button>

                          <button
                            className="flex justify-center items-center w-full py-3 px-4 xl:text-2xl font-bold rounded-2xl bg-rose-500 text-white hover:text-black hover:bg-rose-300 active:scale-90"
                            onClick={daleteProductHandler}>
                            <RiDeleteBin2Line /> <span className="pl-3">Delete Product</span>
                          </button>
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </>
            : <>
                <p>Lodaing ....</p>
              </>
            }
          </>
        )}
        <>
          {update && (
            <>
              <div className="mb-5 md:px-5 lg:px-10 md:py-5 flex flex-col md:flex-row justify-between items-center gap-5 md:border-2 rounded-2xl shadow-2xl">
                <div className="px-5 py-2.5 rounded-3xl border-stone-400 border-3 md:w-full flex flex-col justify-between hover:scale-105 transition ">
                  <div className="relative rounded">
                    <img
                      className="bg-stone-200 object-contain rounded w-full h-full p-3"
                      src={product.image}
                      alt={product.title}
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

                  <div className="lg:px-5 pb-2.5">
                    <p className="mt-4 md:text-3xl text-4xl font-bold">{product.title}</p>
                    <p className="mt-2 font-medium">{product.category}</p>
                    <p className=" text-2xl font-bold my-2">₹ {product.price}</p>
                    <p className="my-2 font-medium text-sm md:text text-justify">
                      {product.description}
                    </p>
                  </div>
                </div>

                <form
                  onSubmit={handleSubmit(UpdateProductHandler)}
                  className="w-full md:p-5 lg:px-10 lg:py-5 flex flex-col items-center border-2 rounded-2xl shadow-2xl">
                  <span className="flex flex-col ">
                    <label
                      className="mt-3 font-semibold"
                      htmlFor="image">
                      Image
                    </label>
                    <input
                      {...register('image')}
                      id="image"
                      type="url"
                      placeholder="Enter your Image URL"
                      className="outline-0 border-b-2 px-2 py-1 font-medium"
                    />

                    <label
                      className="mt-3 font-semibold"
                      htmlFor="title">
                      Title
                    </label>
                    <input
                      {...register('title')}
                      id="title"
                      type="text"
                      placeholder="Enter your title"
                      className="outline-0 border-b-2 px-2 py-1 font-medium"
                    />

                    <label
                      className="mt-3 font-semibold mb-2"
                      htmlFor="description">
                      Description
                    </label>
                    <textarea
                      {...register('description')}
                      id="description"
                      placeholder="Enter your description"
                      className="outline-0 border-2 px-2 py-1 mb-5 rounded font-medium"></textarea>

                    <span className="flex flex-col md:flex-row justify-center items-center gap-5">
                      <span className="flex items-center gap-2.5">
                        <label
                          className="font-semibold"
                          htmlFor="price">
                          Price
                        </label>
                        <input
                          {...register('price')}
                          id="price"
                          type="number"
                          placeholder="₹ 0"
                          className="outline-0 border-2 rounded px-2 py-1 w-25 font-medium"
                        />
                      </span>
                      <span>
                        <select
                          className="border-2 rounded px-2.5 py-1"
                          id="">
                          <option value="men">Men</option>
                          <option value="women">Women</option>
                          <option value="boys">Boys</option>
                          <option value="girls">Girls</option>
                        </select>
                      </span>
                    </span>
                  </span>
                  <button
                    type="submit"
                    className="m-5 px-10 py-2.5 rounded md:rounded-2xl  lg:text-3xl bg-cyan-900 hover:bg-gray-500 text-white active:scale-90">
                    Update Product
                  </button>
                </form>
              </div>
            </>
          )}
        </>
      </div>
    </>
  );
};

export default ProductDetail;
