import React, { createContext, useContext, useEffect, useState } from "react";

const ProductContext = createContext(null);

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [category, setCategory] = useState("");
  const [sorting, setSorting] = useState("");
  const [filteredProducts, setFilteredProducts] = useState([]);
   const [categoryList, setCategoryList] = useState([]);

  useEffect(() => {
     Promise.all([
    fetch("https://dummyjson.com/products").then(res => res.json()),
    fetch("https://dummyjson.com/products/categories").then(res => res.json()),
  ])
    .then(([productsRes, categoriesRes]) => {
      setProducts(productsRes || []);
      setFilteredProducts(productsRes || []);
      setCategoryList(categoriesRes || []);
    })
    .catch(() => {
      setProducts([]);
      setFilteredProducts([]);
      setCategoryList([]);
    });
  }, []);

   useEffect(() => {
    if (!searchQuery) {
      setProducts([]);
      return;
    }

    const timer = setTimeout(() => {
      fetch(`https://dummyjson.com/products/search?q=${searchQuery}`)
        .then((res) => res.json())
        .then((data) => {
          setFilteredProducts(data|| []);
        })
        .catch(() => setFilteredProducts([]));
    }, 500); 

    return () => clearTimeout(timer);
  }, [searchQuery]);

  useEffect(() => {
    if (!category) {
      setFilteredProducts(products);
      return;
    }
       fetch(`https://dummyjson.com/products/category/${category}`)
        .then((res) => res.json())
        .then((data) => {
          setFilteredProducts(data|| []);
        })
        .catch(() => setFilteredProducts([]));
  },[category])

    useEffect(() => {
    if (!sorting) {
      setFilteredProducts(products);
      return;
    }
       fetch(`https://dummyjson.com/products/sortBy=${sorting}&order=asc`)
        .then((res) => res.json())
        .then((data) => {
          setFilteredProducts(data|| []);
        })
        .catch(() => setFilteredProducts([]));
  },[sorting]);

  console.log(filteredProducts)
  return (
    <ProductContext.Provider
      value={{
        filteredProducts,
        setProducts,
        searchQuery,
        category,
        sorting,
        setSearchQuery,
        setCategory,
        setSorting,
        categoryList
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error("useProducts must be used inside ProductProvider");
  }
  return context;
};
