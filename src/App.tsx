import React from "react";
import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import PhotographyGallery from "./Pages/PhotgraphyGallery";
import GraphicGallery from "./Pages/GraphicGallery";
import NotFoundPage from "./Pages/NotFoundPage";
import About from "./Pages/About";

import Solutions from "./Pages/Solutions";
import Contact from "./Pages/Contact";
import { Helmet } from "react-helmet";
import AppStoreRedirecter from "./Pages/AppStoreRedirecter";

function App() {
  return (
    <>
      <Helmet>
        <meta charSet="utf-8" />
        <title>quinn patwardhan</title>
        <meta
          name="description"
          content="see a curated collection of quinn's work, including his photography, graphic design and web development. quinn patwardhan is a creative and software developer based in washington, dc"
        />
      </Helmet>
      <Router>
        <Routes>
          <Route
            path="/determine-appstore/ios/:IOS_LINK/android/:ANDROID_LINK"
            element={<AppStoreRedirecter />}
          />
          <Route path="/solutions" element={<Solutions />} />
          <Route path="/" element={<Home />} />
          <Route path="/photo-gallery" element={<PhotographyGallery />} />
          <Route path="/photography" element={<PhotographyGallery />} />
          <Route path="/graphicdesign" element={<GraphicGallery />} />
          <Route path="/graphics-gallery" element={<GraphicGallery />} />
          <Route path="*" element={<NotFoundPage />} />
          <Route path="/404" element={<NotFoundPage />} />
          <Route path="/aboutme" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Router>
    </>
  );
}

export default App;
