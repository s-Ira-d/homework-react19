import { memo } from "react";
import { Oval } from "react-loader-spinner";

function Loader() {
  return <Oval height={80} width={80} visible={true} />;
}

export default memo(Loader);
