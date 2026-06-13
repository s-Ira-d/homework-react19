import axios from "axios";

const API_KEY = "56277476-94ecaf795ccb119cb9337929d";

export const fetchImages = async (query, page) => {
  const response = await axios.get("https://pixabay.com/api/", {
    params: {
      key: API_KEY,
      q: query,
      page,
      image_type: "photo",
      orientation: "horizontal",
      per_page: 12,
    },
  });

  return response.data.hits.map(
    ({ id, webformatURL, largeImageURL, tags }) => ({
      id,
      webformatURL,
      largeImageURL,
      tags,
    })
  );
};
