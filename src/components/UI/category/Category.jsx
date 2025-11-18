import React from "react";
import { Container, Row, Col } from "reactstrap";
import "../../../styles/category.css";

// Icon pakai RemixIcon (ri)
const categoryData = [
  {
    id: 1,
    display: "Fastfood",
    icon: "ri-restaurant-2-line",
  },
  {
    id: 2,
    display: "Pizza",
    icon: "ri-pie-chart-2-line",
  },
  {
    id: 3,
    display: "Asian Food",
    icon: "ri-bowl-line",
  },
  {
    id: 4,
    display: "Raw Meat",
    icon: "ri-meat-line",
  },
];

const Category = () => {
  return (
    <Container>
      <Row>
        {categoryData.map((item) => (
          <Col lg="3" md="4" sm="6" xs="6" key={item.id}>
            <div className="category__item d-flex align-items-center gap-3">
              <span className="category__icon">
                <i className={item.icon}></i>
              </span>
              <h6>{item.display}</h6>
            </div>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default Category;
