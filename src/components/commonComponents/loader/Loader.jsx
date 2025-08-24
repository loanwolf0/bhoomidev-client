import React from "react";
import PageLoader from "./PageLoader";
import PageContentLoader from "./PageContentLoader";

const Loader = ({ isLoading, fullPage = true, height, children }) => {
  return (
    <>
      {/* Display the loader when isLoading is true */}
      {isLoading ? (fullPage ? <PageLoader /> : <PageContentLoader height={height} />) : null}

      {/* Show children only when not loading */}
      <div style={isLoading ? { display: "none" } : {}}>{children}</div>
    </>
  );
};

export default Loader;
