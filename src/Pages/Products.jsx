import { useSelector } from 'react-redux';
import Product from '../Components/Product';

const Products = () => {
  let products = useSelector(state => state.productReducer.Products);
  console.log(products);

  const productsRender = products.map(product => {
    return <Product key={product.id} product={product} />;
  });

  return (
    <>
      {products.length > 0 ?
        <div className="min-h-[89] grid grid-cols-1 md:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-7 px-4 md:px-0 py-2.5 rounded ">
          {productsRender}
        </div>
      : <div className="min-h-[89vh] flex justify-center items-center">
          <p className="text-4xl font-bold">Loading ....</p>
        </div>
      }
    </>
  );
};

export default Products;
