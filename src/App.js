import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Link, Route, RouterProvider, Routes } from 'react-router';
import router from './container/commonComponents/Router';
import RegisterForm from './container/components/RegisterForm/RegisterForm';
import { Provider } from 'react-redux';
import store from './container/commonComponents/store';

function App() {
  return (
    <Provider store={store}>
        <RouterProvider router={router}/>
        {/* <BrowserRouter>
          <nav>
            <ul>
              <li><Link to="/registerform">Register Form</Link></li>
            </ul>
          </nav>
          <Routes>
            <Route path="/registerform" element={<RegisterForm/>}/>
          </Routes>
        </BrowserRouter> */}
    </Provider>
  );
}

export default App;
