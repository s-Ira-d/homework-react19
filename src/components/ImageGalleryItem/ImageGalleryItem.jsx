import { memo } from "react";

import { GalleryItem, GalleryImage } from "./ImageGalleryItem.styled";

function ImageGalleryItem({ image, onImageClick }) {
  return (
    <GalleryItem>
      <GalleryImage
        src={image.webformatURL}
        alt={image.tags}
        onClick={() => onImageClick(image.largeImageURL)}
      />
    </GalleryItem>
  );
}

export default memo(ImageGalleryItem);
