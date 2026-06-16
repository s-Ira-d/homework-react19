import Searchbar from "./components/Searchbar/Searchbar";
import ImageGallery from "./components/ImageGallery/ImageGallery";
import Loader from "./components/Loader/Loader";
import Button from "./components/Button/Button";
import Modal from "./components/Modal/Modal";

import { useImages } from "./hooks/useImages";

function App() {
  const {
    images,
    loading,
    selectedImage,
    handleSearch,
    loadMore,
    openModal,
    closeModal,
    showLoadMoreButton,
  } = useImages();

  return (
    <>
      <Searchbar onSubmit={handleSearch} />

      <ImageGallery images={images} onImageClick={openModal} />

      {loading && <Loader />}

      {showLoadMoreButton && <Button onClick={loadMore} />}

      {selectedImage && <Modal image={selectedImage} onClose={closeModal} />}
    </>
  );
}

export default App;
