import React from "react";

interface Props {
  src: string;
  alt: string;
}

const ProductImage: React.FC<Props> = React.memo(({ src, alt }) => {
  return (
    <div className="product-image">
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onError={(e) => {
          (e.target as HTMLImageElement).src =
            "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Crect fill='%23f0f0f0' width='400' height='400'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%23999' font-size='20'%3ENo Image%3C/text%3E%3C/svg%3E";
        }}
      />
    </div>
  );
});

ProductImage.displayName = "ProductImage";

export default ProductImage;
