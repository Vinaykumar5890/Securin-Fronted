import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Rating from 'react-rating-stars-component';
import {
  Container, Row, Col, Table, Offcanvas, Form, Pagination, Card, Badge
} from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css'; 

// Helper function to format time in minutes
const formatTime = (minutes) => {
  if (isNaN(minutes) || minutes === null) return 'N/A';
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${h > 0 ? `${h}h ` : ''}${m}m`;
};

// Helper function to truncate title for display
const truncateTitle = (title, length = 30) => {
  return title.length > length ? `${title.substring(0, length)}...` : title;
};

const RatingFilter = ({ onFilterChange }) => {
  const [operator, setOperator] = useState('>=');
  const [value, setValue] = useState(0);

  const handleOperatorChange = (e) => {
    const newOperator = e.target.value;
    setOperator(newOperator);
    onFilterChange(`${newOperator}${value}`);
  };

  const handleRatingChange = (newRating) => {
    setValue(newRating);
    onFilterChange(`${operator}${newRating}`);
  };

  return (
    <Form.Group className="mb-3">
      <Form.Select value={operator} onChange={handleOperatorChange} size="sm" className="mb-2 bg-dark text-light border-secondary">
        <option value=">=">&ge;</option>
        <option value="<=">&le;</option>
        <option value="=">=</option>
      </Form.Select>
      <div className="d-flex align-items-center">
        <Rating
          count={5}
          onChange={handleRatingChange}
          size={24}
          activeColor="#ffd700"
          value={value}
          classNames="custom-rating-stars"
        />
      </div>
    </Form.Group>
  );
};

const App = () => {
  const [recipes, setRecipes] = useState([]);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(15);
  const [total, setTotal] = useState(0);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [filters, setFilters] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [showDrawer, setShowDrawer] = useState(false);

  const API_BASE_URL = 'https://securin-backend.onrender.com/api';

  const fetchRecipes = async (currentPage, currentLimit, filterParams = {}) => {
    setIsLoading(true);
    try {
      const params = new URLSearchParams({
        page: currentPage,
        limit: currentLimit,
        ...filterParams,
      }).toString();

      const endpoint = Object.keys(filterParams).length > 0 ? 'search' : '';
      const response = await axios.get(`${API_BASE_URL}/recipes/${endpoint}?${params}`);

      setRecipes(response.data.data);
      if (Object.keys(filterParams).length === 0) {
        setTotal(response.data.total);
      } else {
        setTotal(response.data.data.length);
      }
    } catch (error) {
      console.error('Error fetching recipes:', error);
      setRecipes([]);
      setTotal(0);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchRecipes(page, limit, filters);
  }, [page, limit, filters]);

  const handleFilterChange = (filterName, value) => {
    const newFilters = { ...filters };
    if (value) {
      newFilters[filterName] = value;
    } else {
      delete newFilters[filterName];
    }
    setFilters(newFilters);
    setPage(1);
  };

  const handleRowClick = (recipe) => {
    setSelectedRecipe(recipe);
    setShowDrawer(true);
  };

  const renderPagination = () => {
    const totalPages = Math.ceil(total / limit);
    if (totalPages <= 1) return null;
    let items = [];
    for (let number = 1; number <= totalPages; number++) {
      items.push(
        <Pagination.Item key={number} active={number === page} onClick={() => setPage(number)} className="bg-dark text-light border-secondary">
          {number}
        </Pagination.Item>,
      );
    }
    return (
      <Pagination size="sm" className="justify-content-center mt-4">
        <Pagination.Prev onClick={() => setPage(page > 1 ? page - 1 : 1)} disabled={page === 1} className="bg-dark text-light border-secondary" />
        {items}
        <Pagination.Next onClick={() => setPage(page < totalPages ? page + 1 : totalPages)} disabled={page === totalPages} className="bg-dark text-light border-secondary" />
      </Pagination>
    );
  };

  return (
    <div className="bg-dark text-light min-vh-100">
      <Container className="py-5">
        <h1 className="text-center mb-5 display-4 fw-bold text-glow">Recipe Compass 🧭</h1>
        
        <Card className="p-3 mb-4 bg-secondary border-0 shadow-lg">
          <Row>
            <Col xs={12} md={6} lg={3} className="mb-3">
              <Form.Control
                type="text"
                placeholder="Search by Title"
                onChange={(e) => handleFilterChange('title', e.target.value)}
                className="bg-dark text-light border-secondary form-control-custom"
              />
            </Col>
            <Col xs={12} md={6} lg={3} className="mb-3">
              <Form.Control
                type="text"
                placeholder="Search by Cuisine"
                onChange={(e) => handleFilterChange('cuisine', e.target.value)}
                className="bg-dark text-light border-secondary form-control-custom"
              />
            </Col>
            <Col xs={12} md={6} lg={3} className="mb-3">
              <Form.Control
                type="text"
                placeholder="Time <= (min)"
                onChange={(e) => handleFilterChange('total_time', `*<=${e.target.value}`)}
                className="bg-dark text-light border-secondary form-control-custom"
              />
            </Col>
            <Col xs={12} md={6} lg={3} className="mb-3">
              <RatingFilter onFilterChange={(value) => handleFilterChange('rating', value)} />
            </Col>
          </Row>
        </Card>

        <div className="d-flex justify-content-end align-items-center mb-3">
          <span className="me-2 text-muted">Items per page:</span>
          <Form.Select
            style={{ width: '150px' }}
            onChange={(e) => setLimit(parseInt(e.target.value, 10))}
            value={limit}
            className="bg-dark text-light border-secondary"
          >
            <option value="15">15</option>
            <option value="25">25</option>
            <option value="50">50</option>
          </Form.Select>
        </div>

        <div className="table-responsive">
          <Table striped bordered hover responsive variant="dark" className="text-light table-hover-custom">
            <thead>
              <tr>
                <th>Title</th>
                <th>Cuisine</th>
                <th>Rating</th>
                <th>Total Time</th>
                <th>Serves</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan="5" className="text-center py-5">
                    <div className="spinner-border text-light spinner-lg" role="status">
                      <span className="visually-hidden">Loading...</span>
                    </div>
                    <p className="mt-2 text-muted">Fetching delicious recipes...</p>
                  </td>
                </tr>
              ) : recipes.length > 0 ? (
                recipes.map((recipe) => (
                  <tr key={recipe._id} onClick={() => handleRowClick(recipe)} style={{ cursor: 'pointer' }}>
                    <td>{truncateTitle(recipe.title)}</td>
                    <td><Badge bg="secondary" className="p-2">{recipe.cuisine}</Badge></td>
                    <td>
                      {recipe.rating !== null ? (
                        <Rating
                          count={5}
                          value={recipe.rating}
                          size={20}
                          edit={false}
                          isHalf={true}
                          activeColor="#ffd700"
                        />
                      ) : (
                        'N/A'
                      )}
                    </td>
                    <td>{formatTime(recipe.total_time)}</td>
                    <td>{recipe.serves}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-center py-5">
                    <h5 className="text-danger fw-bold">Oops! No recipes found. Try a different search.</h5>
                  </td>
                </tr>
              )}
            </tbody>
          </Table>
        </div>
        
        {Object.keys(filters).length === 0 && renderPagination()}

        <Offcanvas show={showDrawer} onHide={() => setShowDrawer(false)} placement="end" className="bg-dark text-light">
          <Offcanvas.Header closeButton className="border-bottom border-secondary">
            <Offcanvas.Title className="fw-bold fs-4">{selectedRecipe?.title}</Offcanvas.Title>
          </Offcanvas.Header>
          <Offcanvas.Body>
            {selectedRecipe && (
              <Card bg="secondary" text="light" className="p-3 border-0 shadow-sm">
                <Card.Body>
                  <Card.Text>
                    <strong>Cuisine:</strong> <Badge bg="dark" className="p-2 ms-2">{selectedRecipe.cuisine}</Badge>
                  </Card.Text>
                  <Card.Text className="mt-3">
                    <strong>Description:</strong> <br/> <p className="text-muted mt-2">{selectedRecipe.description}</p>
                  </Card.Text>
                  <Row className="my-3 text-center">
                    <Col>
                      <strong>Total Time:</strong><br/>{formatTime(selectedRecipe.total_time)}
                    </Col>
                    <Col>
                      <strong>Serves:</strong><br/>{selectedRecipe.serves}
                    </Col>
                  </Row>
                  
                  <div className="hr-custom"></div>
                  
                  <h5 className="mb-3 mt-4">Nutritional Information</h5>
                  <Table bordered size="sm" variant="dark">
                    <tbody>
                      {selectedRecipe.nutrients &&
                        Object.entries(selectedRecipe.nutrients).map(([key, value]) => (
                          <tr key={key}>
                            <td>{key.replace(/([A-Z])/g, ' $1').trim()}</td>
                            <td>{value !== null ? value : 'N/A'}</td>
                          </tr>
                        ))}
                    </tbody>
                  </Table>
                </Card.Body>
              </Card>
            )}
          </Offcanvas.Body>
        </Offcanvas>
      </Container>
    </div>
  );
};

export default App;