import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./Navbar";
import { lazy, Suspense } from "react";

const Databinding = lazy(() => import("./Databinding"));
const DiscountOffer = lazy(() => import("./DiscountOffer"));
const Search = lazy(() => import("./search"));
const ProductView = lazy(() => import("./ProductView"));
const UnControlledForm = lazy(() => import("./UnControlledForm"));
const ControlledForm = lazy(() => import("./ControlledForm"));
const FormikForm = lazy(() => import("./FormikForm"));
const Product = lazy(() => import("./Product"));

function Layout() {
  return (
    <BrowserRouter>
      <Navbar />
      <main className="app-content container">
        <Suspense
          fallback={
            <div className="app-loading" role="status">
              <span className="spinner-border spinner-border-sm" aria-hidden="true"></span>
              <span>Loading your workspace...</span>
            </div>
          }
        >
          <Routes>
            <Route path="/databinding" element={<Databinding />} />
            <Route path="/offer" element={<DiscountOffer />} />
            <Route path="/products" element={<Search />} />
            <Route path="/product-view/:id" element={<ProductView />} />
            <Route path="/product-list" element={<Product />} />
            <Route path="/product" element={<Product />} />
            <Route path="/uncontrolled" element={<UnControlledForm />} />
            <Route path="/controlled" element={<ControlledForm />} />
            <Route path="/formik" element={<FormikForm />} />
            <Route path="*" element={<Databinding />} />
          </Routes>
        </Suspense>
      </main>
    </BrowserRouter>
  );
}

export default Layout;
