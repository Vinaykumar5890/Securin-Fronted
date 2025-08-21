### ⚛️ Securin Recipe Frontend

This is a modern, responsive single-page application built with **React.js** and **React Bootstrap**. It serves as a frontend client for the **Securin Recipe API**, allowing users to browse, search, and view detailed information on a wide range of recipes.

The backend API is hosted on Render and can be found in this repository: [https://github.com/Vinaykumar5890/Securin-Backend](https://github.com/Vinaykumar5890/Securin-Backend)

-----

### 🌟 Features

  * **Responsive UI:** Fully responsive design using **React Bootstrap**, providing an optimal viewing experience across all devices.
  * **Dynamic Data Fetching:** Fetches data from a RESTful API to display a list of recipes.
  * **Pagination:** Efficiently loads recipes in paginated chunks to handle large datasets.
  * **Interactive Filters:** Allows users to filter recipes by **title**, **cuisine**, **total time**, and **rating**.
  * **Detailed View:** Clicking on a recipe opens a stylish `Offcanvas` drawer with detailed nutritional information.
  * **Dark Theme:** A sleek, dark-themed interface for a modern and eye-pleasing user experience.
  * **Custom Styling:** Incorporates custom CSS to enhance the visual appeal of various components, including the table and loading states.

-----

### 🛠️ Technologies Used

  * **Frontend:** React.js
  * **Styling:** React Bootstrap, Custom CSS
  * **State Management:** React Hooks (`useState`, `useEffect`)
  * **API Calls:** Axios
  * **Other:** `react-rating-stars-component`

-----

### 📦 Installation & Setup

1.  **Clone the repository:**

    ```bash
    git clone https://github.com/your-username/your-repo-name.git
    cd your-repo-name
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    ```

    This command will install all the necessary packages, including `react-bootstrap`, `axios`, and `react-rating-stars-component`.

3.  **Start the development server:**

    ```bash
    npm run dev
    ```

    The application will be available at `http://localhost:5173`.

-----

### 📝 Usage

The application is straightforward to use.

  * **Browse Recipes:** The main table displays a paginated list of recipes. You can change the number of items per page.
  * **Filter Recipes:** Use the search bars and dropdowns at the top of the page to filter the recipes based on your criteria. The pagination will automatically reset and display the filtered results.
  * **View Details:** Click on any row in the table to open a side drawer with a detailed breakdown of the recipe's nutrients.

-----

### 🤝 Contributing

Contributions are welcome\! If you find any issues or have suggestions for improvements, please open an issue or submit a pull request.

-----

### 📄 License

This project is licensed under the MIT License.