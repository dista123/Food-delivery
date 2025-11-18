import React, { useState, useEffect } from "react";
import { Container, Row, Col } from "reactstrap";
import products from "../assets/fake-data/products";
import ProductCard from "../components/UI/product-card/ProductCard";
import Helmet from "../components/Helmet/Helmet";
import CommonSection from "../components/UI/common-section/CommonSection";
import ReactPaginate from "react-paginate";

import "../styles/product-card.css";
import "../styles/pagination.css";

const Pizzas = () => {
  const [pageNumber, setPageNumber] = useState(0);
  const [sortOption, setSortOption] = useState("default");
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("all");
  const [filteredProducts, setFilteredProducts] = useState(products);

  useEffect(() => {
    let filtered = [...products];

    // Filter kategori
    if (category !== "all") {
      filtered = filtered.filter(
        (item) => item.category.toLowerCase() === category.toLowerCase()
      );
    }

    // Filter pencarian
    if (searchTerm.trim() !== "") {
      filtered = filtered.filter((item) =>
        item.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Sorting
    switch (sortOption) {
      case "ascending":
        filtered.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case "descending":
        filtered.sort((a, b) => b.title.localeCompare(a.title));
        break;
      case "high-price":
        filtered.sort((a, b) => b.price - a.price);
        break;
      case "low-price":
        filtered.sort((a, b) => a.price - b.price);
        break;
      default:
        break;
    }

    setFilteredProducts(filtered);
    setPageNumber(0); // reset halaman tiap filter berubah
  }, [sortOption, searchTerm, category]);

  // Pagination
  const productPerPage = 8;
  const visitedPage = pageNumber * productPerPage;
  const displayPage = filteredProducts.slice(
    visitedPage,
    visitedPage + productPerPage
  );
  const pageCount = Math.ceil(filteredProducts.length / productPerPage);

  const changePage = ({ selected }) => {
    setPageNumber(selected);
  };

  return (
    <Helmet title="All Foods">
      <CommonSection title="All Foods" />

      <section className="py-5">
        <Container>
          {/* Filter & Sort Section */}
          <Row className="mb-4 gy-3 align-items-center">
            {/* Search */}
            <Col lg="4" md="6" sm="12">
              <div className="search__box shadow-sm rounded-3 px-3 py-2 d-flex align-items-center bg-light">
                <i className="ri-search-line me-2 text-muted"></i>
                <input
                  type="text"
                  placeholder="Cari menu favoritmu..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-100 border-0 bg-light"
                  style={{ outline: "none" }}
                />
              </div>
            </Col>

            {/* Filter kategori */}
            <Col lg="4" md="3" sm="6">
              <div className="filter__widget">
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="form-select shadow-sm rounded-3"
                >
                  <option value="all">Semua Kategori</option>
                  <option value="pizza">Pizza</option>
                  <option value="burger">Burger</option>
                  <option value="bread">Bread</option>
                </select>
              </div>
            </Col>

            {/* Sort */}
            <Col lg="4" md="3" sm="6">
              <div className="sorting__widget text-md-end text-sm-start">
                <select
                  value={sortOption}
                  onChange={(e) => setSortOption(e.target.value)}
                  className="form-select shadow-sm rounded-3"
                >
                  <option value="default">Urutan Default</option>
                  <option value="ascending">A-Z</option>
                  <option value="descending">Z-A</option>
                  <option value="high-price">Harga Tertinggi</option>
                  <option value="low-price">Harga Terendah</option>
                </select>
              </div>
            </Col>
          </Row>

          {/* Product List */}
          <Row className="gy-4">
            {displayPage.length > 0 ? (
              displayPage.map((item) => (
                <Col
                  lg="3"
                  md="4"
                  sm="6"
                  xs="6"
                  key={item.id}
                  className="d-flex justify-content-center"
                >
                  <ProductCard item={item} />
                </Col>
              ))
            ) : (
              <Col lg="12" className="text-center">
                <h5 className="mt-5 text-muted">Tidak ada produk ditemukan 😢</h5>
              </Col>
            )}
          </Row>

          {/* Pagination */}
          {pageCount > 1 && (
            <div className="d-flex justify-content-center mt-5">
              <ReactPaginate
                pageCount={pageCount}
                onPageChange={changePage}
                previousLabel={"←"}
                nextLabel={"→"}
                containerClassName="paginationBttns"
                activeClassName="activePage"
              />
            </div>
          )}
        </Container>
      </section>
    </Helmet>
  );
};

export default Pizzas;
