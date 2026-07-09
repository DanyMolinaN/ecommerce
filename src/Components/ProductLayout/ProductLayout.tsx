import React, { useContext, useEffect, useRef, useState, useCallback } from "react";
import styled from "styled-components";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import ProductCard from "../ProductCard/ProductCard";
import { Context } from "../../Context/ProductContext";
import { Product, ProductContextState } from "../../Types/Product";
import api from "../../api/client";

const Container = styled.div`
  background-color: ${(props) => props.theme.background};
  display: flex;
  justify-content: center;
  overflow: auto;
  min-height: calc(100vh - 76px);
  padding: 48px 0 120px;
`;
const Wrapper = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  width: min(92%, 1280px);
  max-width: 1280px;
  gap: 28px;
  padding-inline: 20px;
`;
const SectionHeader = styled.div`
  grid-column: 1 / -1;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 0 16px 16px;
  color: ${(props) => props.theme.text};
`;
const Heading = styled.h2`
  margin: 0;
  font-size: clamp(1.8rem, 2.5vw, 2.4rem);
`;
const Subheading = styled.p`
  margin: 0;
  color: ${(props) => props.theme.subtext || '#64748b'};
  max-width: 720px;
`;

const UpArrowWrapper = styled.div`
  position: fixed;
  bottom: 90px;
  left: 24px;
  border-radius: 50%;
  height: 56px;
  width: 56px;
  z-index: 20;
  display: flex;
  justify-content: center;
  align-items: center;
  background: rgba(255,255,255,0.94);
  box-shadow: 0 12px 28px rgba(15,23,42,0.18);
  cursor: pointer;
  transition: transform 180ms ease, opacity 180ms ease;
  opacity: 0.9;

  &:hover {
    transform: translateY(-2px);
    opacity: 1;
  }
`;

  const ProductLayout: React.FC = () => {

  const [visible, setVisible] = useState<boolean>(false);

  const ref = useRef<HTMLDivElement>(null);

  const toggleVisible = useCallback(() => {
    if (ref.current !== null) {
      const scrolled: number = ref.current.scrollTop;
      if (scrolled > 300) {
        setVisible(true);
      } else if (scrolled <= 300) {
        setVisible(false);
      }
    }
  }, []);

  const handleScrollToTop = () => {
    if (ref.current !== null) {
      ref.current.scrollTo({
        top: 0,
        left: 0,
        behavior: "smooth",
      })
    }
}
const { search } = useContext(Context) as ProductContextState;
const [productData, setProductData] = useState<Product[]>([]);

async function getProducts() {
  try {
    const { data } = await api.get<Product[]>('/products/read/all');
    setProductData(data);
  } catch {
    // Ignore product loading errors for now.
  }
}

useEffect(() => {
  const div = ref.current;
  if (div !== null) {
    div.addEventListener('scroll', toggleVisible);
    return () => div.removeEventListener('scroll', toggleVisible);
  }
}, [toggleVisible]);
useEffect(() => {
  void getProducts();
}, []);

return (
  <Container onScroll={toggleVisible} ref={ref} >
    <Wrapper>
      <SectionHeader>
        <div>
          <Heading>Tienda exclusiva</Heading>
          <Subheading>Explora productos seleccionados, imágenes nítidas y un diseño moderno para una experiencia de compra sencilla.</Subheading>
        </div>
      </SectionHeader>
      { search === ""
        ? productData.map((product, index) => {
          return (
            <ProductCard
              key={index}
              itemId={product.itemId}
              imageUrl={product.imageUrl}
name={product.name}
description={product.description}
price={product.price}
amount={1}
/>
);
})
: productData.filter((product) =>
product.name.toLowerCase().includes(search.toLowerCase())
).map((product, index) => {
return (
<ProductCard
key={index}
itemId={product.itemId}
imageUrl={product.imageUrl}
name={product.name}
description={product.description}
price={product.price}
amount={1}
/>
);
})
}
<UpArrowWrapper onClick={handleScrollToTop} >
<KeyboardArrowUpIcon style={{
zIndex: "2",
fontSize: "2.5em",
backgroundColor: "#ccc",
borderRadius: "50%",
color: "gray",
display: visible ? "inline" : "none",
}} />
</UpArrowWrapper>
</Wrapper>
</Container>
);
};

export default ProductLayout;