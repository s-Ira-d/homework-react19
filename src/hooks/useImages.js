import { useReducer, useEffect, useMemo } from "react";
import { fetchImages } from "../services/pixabayApi";

const initialState = {
  query: "",
  images: [],
  page: 1,
  loading: false,
  selectedImage: null,
};

function imagesReducer(state, action) {
  switch (action.type) {
    case "SET_QUERY":
      return {
        ...state,
        query: action.payload,
        images: [],
        page: 1,
      };

    case "SET_LOADING":
      return {
        ...state,
        loading: action.payload,
      };

    case "SET_IMAGES":
      return {
        ...state,
        images:
          state.page === 1
            ? action.payload
            : [...state.images, ...action.payload],
      };

    case "LOAD_MORE":
      return {
        ...state,
        page: state.page + 1,
      };

    case "OPEN_MODAL":
      return {
        ...state,
        selectedImage: action.payload,
      };

    case "CLOSE_MODAL":
      return {
        ...state,
        selectedImage: null,
      };

    default:
      return state;
  }
}

export function useImages() {
  const [state, dispatch] = useReducer(imagesReducer, initialState);

  useEffect(() => {
    if (!state.query) return;

    const getImages = async () => {
      try {
        dispatch({
          type: "SET_LOADING",
          payload: true,
        });

        const images = await fetchImages(state.query, state.page);

        dispatch({
          type: "SET_IMAGES",
          payload: images,
        });
      } catch (error) {
        console.log(error);
      } finally {
        dispatch({
          type: "SET_LOADING",
          payload: false,
        });
      }
    };

    getImages();
  }, [state.query, state.page]);

  const handleSearch = (query) => {
    dispatch({
      type: "SET_QUERY",
      payload: query,
    });
  };

  const loadMore = () => {
    dispatch({
      type: "LOAD_MORE",
    });
  };

  const openModal = (imageUrl) => {
    dispatch({
      type: "OPEN_MODAL",
      payload: imageUrl,
    });
  };

  const closeModal = () => {
    dispatch({
      type: "CLOSE_MODAL",
    });
  };

  const showLoadMoreButton = useMemo(() => {
    return state.images.length > 0 && !state.loading;
  }, [state.images, state.loading]);

  return {
    ...state,
    handleSearch,
    loadMore,
    openModal,
    closeModal,
    showLoadMoreButton,
  };
}
