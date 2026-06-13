import { GalleryItem, GalleryImage } from "./ImageGalleryItem.styled";

export default function ImageGalleryItem({ image, onImageClick }) {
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
