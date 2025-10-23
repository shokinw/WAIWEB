import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContextProvider";
import Title from "./Title";
import ProductItem from "./ProductItem";

const RelatedProducts = ({ category, subCategory }) => {
  const { products } = useContext(ShopContext);
  const [related, setRelated] = useState([]);

  useEffect(() => {
    if (products.length > 0) {
      let productsCopy = products.filter(
        (item) => category === item.category && subCategory === item.subCategory
      );
      setRelated(productsCopy.slice(0, 4)); // Show exactly 4 related products
    }
  }, [products, category, subCategory]);

  return (
    <div className="my-16 sm:my-20 px-4 bg-gradient-to-r from-[#933757]/5 via-white to-[#933757]/5 py-12 rounded-3xl">
      <div className="text-center mb-12">
        <div className="inline-block px-4 py-2 bg-[#933757]/10 rounded-full mb-4">
          <span className="text-[#933757] text-sm font-semibold">✨ You Might Also Like</span>
        </div>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#933757] to-[#7a2d47]">
          Related Products
        </h2>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8 max-w-6xl mx-auto">
        {related.map((item, index) => (
          <ProductItem
            key={index}
            id={item._id}
            name={item.name}
            price={item.price}
            images={item.images}
            image={item.image}
          />
        ))}
      </div>
    </div>
  );
};

export default RelatedProducts;
