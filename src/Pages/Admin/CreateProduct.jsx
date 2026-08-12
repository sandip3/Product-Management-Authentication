import { nanoid } from 'nanoid';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { asyncCreateProduct } from '../../Features/Products/ProductAction';

const CreateProduct = () => {
  const { handleSubmit, reset, register } = useForm({});

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const AddProductHandler = product => {
    product.id = nanoid();
    console.table(product);

    dispatch(asyncCreateProduct(product));
    navigate('/products');

    reset();
  };

  return (
    <>
      <div className="flex justify-center items-center md:min-h-[87vh] ">
        <form
          onSubmit={handleSubmit(AddProductHandler)}
          className="p-5 md:px-10 md:py-5 flex flex-col items-center border-2 rounded-2xl shadow-2xl">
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

            <span className="flex gap-5">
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
            className="m-5 px-10 py-2.5 rounded md:text-3xl bg-cyan-900 hover:bg-gray-500 text-white active:scale-90">
            Add Product
          </button>
        </form>
      </div>
    </>
  );
};

export default CreateProduct;
