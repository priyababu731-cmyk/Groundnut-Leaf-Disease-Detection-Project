# Groundnut Leaf Disease Detection Project

This project is a **Deep Learning-based Plant Disease Detection System** that identifies diseases in groundnut leaves and provides **descriptions and fertilizer recommendations**. It is built using a **Flask backend** and a **React frontend**.

---

## 🚀 Features

- 📸 Upload plant leaf images
- 🧠 Deep Learning model prediction (Xception)
- 📊 Displays prediction with confidence score
- 🌱 Provides disease description
- 💊 Suggests fertilizer/treatment
- ⚡ Fast API using Flask
- 🎨 Interactive UI using React

---

## 🧠 Model Details

- Architecture: **Xception Fine-Tuned**
- Input Size: **224 x 224**
- Classes:
  - Early Leaf Spot
  - Early Rust
  - Healthy Leaf
  - Late Leaf Spot
  - Nutrition Deficiency
  - Rust

---

## 🏗️ Project Structure

```
Groundnutproject/
│
├── Backend/
│   ├── env/
│   ├── app.py
│   ├── model_xception_fine_tuned.h5
│   └── requirements.txt
│
├── Frontend/
│   ├── groundnut/
│   ├── src/
│   ├── public/
│   └── package.json
│
└── README.md
```

---

## ⚙️ Installation & Setup

### 🔹 Backend (Flask)

1. Navigate to backend:
```bash
cd "Backend"
```

2. Activate virtual environment:
```bash
python -m venv .venv
.venv\Scripts\Activate.ps1   # Windows PowerShell
# or
.venv\Scripts\activate.bat   # Windows CMD
```

3. Install dependencies (if not already installed):
```bash
pip install -r requirements.txt
```

4. Run Flask server:
```bash
python app.py
```

Backend will run on:
```
http://127.0.0.1:5000
http://192.168.1.38:5000
```

---

### 🔹 Frontend (React + Vite)

1. Navigate to frontend:
```bash
cd "Frontend/groundnut"
```

2. Install dependencies:
```bash
npm install
```

3. Run frontend:
```bash
npm run dev
```

Frontend will run on:
```
http://localhost:5173
```

---

## 🔌 API Endpoint

### POST `/predict`

Upload image and get prediction.

#### Request:

* Form Data:
  * `file`: Image file (JPG, PNG, etc.)

#### Response:

```json
{
  "prediction": "early_leaf_spot_1",
  "confidence": 0.9645
}
```

---

## 🖼️ Usage

1. Open the frontend in browser: `http://localhost:5173`
2. Upload a groundnut leaf image
3. Click **Predict**
4. View results with confidence score instantly

---

## 🎯 Applications

* Smart Agriculture 🌾
* Crop Disease Monitoring
* Farmer Assistance Tools
* AI-based Decision Support System

---

## 🛠️ Technologies Used

* **Backend:**
  - Python 3.12.6
  - Flask
  - TensorFlow/Keras
  - NumPy, Pillow
  
* **Frontend:**
  - React 18.3.1
  - Vite 6.4.2
  - Axios
  - HTML, CSS

---

## 🚀 Quick Start (All in One)

### Windows PowerShell

```powershell
# Terminal 1 - Backend
cd "Backend\env"
.\Scripts\Activate.ps1
python app.py

# Terminal 2 - Frontend
cd "Frontend\groundnut"
npm run dev
```

Then open browser and go to: `http://localhost:5173`

---

## 📝 Environment Details

- **Python Version:** 3.12.6
- **Node.js Version:** Latest (16+)
- **Virtual Environment:** Create a local `.venv` inside `Backend/`

---

## Deployment Notes

- Frontend API calls now use `VITE_API_URL`, with `http://localhost:5000` as the local fallback.
- The backend entry point for deployment is `Backend/app.py`.
- The model file `model_xception_fine_tuned.h5` is expected in `Backend/` and also supports the older `Backend/env/` location as a fallback.
- Use Git LFS for `.h5` files because GitHub blocks regular files larger than 100 MiB.

---

## 👩‍💻 Author

**Priya**

---

## 📌 Future Enhancements

* 🌍 Deploy to cloud (AWS / Heroku / Render)
* 📱 Mobile-friendly UI improvements
* 🔍 Multi-model ensemble predictions
* 📈 Disease severity detection
* 🌐 Multi-language support
* 📊 Historical prediction analytics
* 💾 Save predictions to database

---

## ⭐ If you like this project

Give it a ⭐ on GitHub and share it!

---

## 📄 License

MIT License

---

## 🤝 Contributing

Contributions are welcome! Feel free to submit issues and pull requests.

---

## 📧 Contact

For questions or suggestions, reach out to the project maintainer.

---

**Happy Disease Detection! 🌾🚀**
