import { useState, useEffect } from "react";

import Searchbar from "./components/Searchbar/Searchbar.jsx";
import ImageGallery from "./components/ImageGallery/ImageGallery.jsx";
import Loader from "./components/Loader/Loader.jsx";
import Button from "./components/Button/Button.jsx";
import Modal from "./components/Modal/Modal.jsx";

import { fetchImages } from "./services/pixabayApi.js";

function App() {
  const [query, setQuery] = useState("");

  const [images, setImages] = useState([]);

  const [page, setPage] = useState(1);

  const [loading, setLoading] = useState(false);

  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    if (!query) return;

    const getImages = async () => {
      try {
        setLoading(true);

        const newImages = await fetchImages(query, page);

        setImages((prev) => (page === 1 ? newImages : [...prev, ...newImages]));
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    getImages();
  }, [query, page]);

  const handleSearch = (query) => {
    setQuery(query);
    setImages([]);
    setPage(1);
  };

  const loadMore = () => {
    setPage((prev) => prev + 1);
  };
  console.log("selectedImage:", selectedImage);
  return (
    <>
      <Searchbar onSubmit={handleSearch} />

      <ImageGallery images={images} onImageClick={setSelectedImage} />

      {loading && <Loader />}

      {images.length > 0 && !loading && <Button onClick={loadMore} />}

      {selectedImage && (
        <Modal image={selectedImage} onClose={() => setSelectedImage(null)} />
      )}
    </>
  );
}

export default App;
