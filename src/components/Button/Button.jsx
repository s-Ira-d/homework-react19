import { memo } from "react";
import { LoadMoreButton } from "./Button.styled";

function Button({ onClick }) {
  return <LoadMoreButton onClick={onClick}>Load More</LoadMoreButton>;
}

export default memo(Button);
