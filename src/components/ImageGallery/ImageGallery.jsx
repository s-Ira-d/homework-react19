import ImageGalleryItem from "../ImageGalleryItem/ImageGalleryItem";

import { Gallery } from "./ImageGallery.styled";

export default function ImageGallery({ images, onImageClick }) {
  return (
    <Gallery>
      {images.map((image) => (
        <ImageGalleryItem
          key={image.id}
          image={image}
          onImageClick={onImageClick}
        />
      ))}
    </Gallery>
  );
}
