const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

app.post('/auth/login', (req, res) => {
  const { email, password } = req.body;

  if (email === 'francisco@rojas.com' && password === 'test123') {
    return res.json({
      success: true,
      token: "ABC123TOKEN",
      user: { email }
    });
  }

  return res.status(401).json({ 
    success: false,
    message: "Credenciales incorrectas"
  });
});

app.listen(3000, () => {
  console.log("Backend corriendo en http://localhost:3000");
});
