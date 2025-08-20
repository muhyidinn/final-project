import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';

import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();


// import React, { useState } from 'react';
// import {
//   AppBar,
//   Toolbar,
//   Typography,
//   Container,
//   Button,
//   Card,
//   CardContent,
//   TextField,
//   Box
// } from '@mui/material';
// import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

// function Home() {
//   const [name, setName] = useState('');
//   const [email, setEmail] = useState('');
//   const [errors, setErrors] = useState({});

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     let newErrors = {};
//     if (!name) newErrors.name = "Name is required";
//     if (!email) newErrors.email = "Email is required";
//     setErrors(newErrors);

//     if (Object.keys(newErrors).length === 0) {
//       alert(`Submitted:\nName: ${name}\nEmail: ${email}`);
//       setName('');
//       setEmail('');
//     }
//   };

//   return (
//     <Container maxWidth="sm" sx={{ marginTop: 4 }}>
//       <Card>
//         <CardContent>
//           <Typography variant="h5" gutterBottom>
//             Contact Form
//           </Typography>
//           <Box component="form" onSubmit={handleSubmit} noValidate>
//             <TextField
//               fullWidth
//               label="Name"
//               value={name}
//               onChange={(e) => setName(e.target.value)}
//               error={!!errors.name}
//               helperText={errors.name}
//               margin="normal"
//             />
//             <TextField
//               fullWidth
//               label="Email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               error={!!errors.email}
//               helperText={errors.email}
//               margin="normal"
//             />
//             <Button
//               type="submit"
//               variant="contained"
//               sx={{ mt: 2 }}
//             >
//               Submit
//             </Button>
//           </Box>
//         </CardContent>
//       </Card>
//     </Container>
//   );
// }

// function About() {
//   return (
//     <Container maxWidth="sm" sx={{ marginTop: 4 }}>
//       <Card>
//         <CardContent>
//           <Typography variant="h5" gutterBottom>About Page</Typography>
//           <Typography>
//             This is a demo app using React, Material UI, and React Router.
//           </Typography>
//         </CardContent>
//       </Card>
//     </Container>
//   );
// }

// function App() {
//   return (
//     <Router>
      
//       <AppBar position="static">
//         <Toolbar>
//           <Typography variant="h6" sx={{ flexGrow: 1 }}>
//             My MUI App
//           </Typography>
//           <Button color="inherit" component={Link} to="/">Home</Button>
//           <Button color="inherit" component={Link} to="/about">About</Button>
//         </Toolbar>
//       </AppBar>

//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/about" element={<About />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;
