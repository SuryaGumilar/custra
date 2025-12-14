# -AC-03-Predictive-Lead-Scoring-Portal-for-Banking-Sales

# Bank Marketing Prediction System

> **Optimalisasi Telemarketing Perbankan Menggunakan Machine Learning & Web-Based Lead Scoring.**


## Tentang Proyek
Proyek ini adalah sistem *End-to-End Machine Learning yang diintegrasikan dengan web* yang dirancang untuk membantu tim sales bank meningkatkan konversi produk Deposito Berjangka (*Term Deposit*).

Sistem ini memprediksi nasabah mana yang memiliki probabilitas tinggi untuk setuju, dan menampilkannya dalam Dashboard Prioritas (Lead Scoring).

### Fitur Utama
Predictive Engine   : Menggunakan Random Forest, Logistic Regression, XGBoost Classifier untuk memprediksi ketertarikan nasabah.
Lead Scoring System : Klasifikasi nasabah.
---

## Arsitektur & Tech Stack

* **Machine Learning:** Python, Scikit-Learn, Pandas, numpy, Joblib.
* **Dataset:** [UCI Bank Marketing Dataset](https://archive.ics.uci.edu/ml/datasets/bank+marketing).

---

## 📂 Struktur Folder
```text
├── Project Capstone/            # Folder Machine Learning
   ├── Capstone.ipynb            # Notebook Eksperimen & Training
   ├── preprocessing.py          # Custom Transformer Class 
   ├── pipeline_best_model.pkl   # Model Final (Random Forest)
   └── Label_encoder.pkl         # Objek encoder untuk menerjemahkan hasil prediksi numerik dari model

---

## Project Workflow

1. Data Exploration (EDA)
- Memuat dataset bank-additional-full.csv
- Memeriksa struktur data dan tipe variabel.
- Analisis distribusi target: Ditemukan ketidakseimbangan kelas (No: 88.7%, Yes: 11.3%).
- Visualisasi data target.

2. Feature Engineering & Handling Data Leakage
Menggunakan **Custom Transformers** (`BaseEstimator`, `TransformerMixin`) untuk:
- **Drop `duration`**: Kolom ini dihapus karena nilainya baru diketahui setelah panggilan berakhir (menyebabkan *data leakage* jika digunakan untuk prediksi masa depan).
- **Transform `pdays`**: Mengubah jumlah hari sejak kontak terakhir menjadi fitur biner `previously_contacted`.
- **Imputation**: Mengisi nilai 'unknown' pada fitur kategorikal dengan modus.

3. Preprocessing Pipeline
Semua tahapan preprocessing dibungkus dalam Scikit-Learn `Pipeline` untuk mencegah kebocoran data validasi:
- **Numerical Features**: Standarisasi menggunakan `StandardScaler`.
- **Categorical Features**: Encoding menggunakan `OneHotEncoder`.

4. Model Training & Tuning
Tiga algoritma diuji dengan strategi penanganan *imbalanced data* (`class_weight='balanced'` atau `scale_pos_weight`):
  1.  Logistic Regression
  2.  Random Forest Classifier
  3.  XGBoost Classifier

Hyperparameter tuning dilakukan menggunakan `RandomizedSearchCV` dengan 5-fold Cross Validation.

5. Evaluation Results
Model dievaluasi utamanya menggunakan **F1-Score** karena akurasi bisa bias pada data tidak seimbang.

| Model               | Accuracy        | F1-Score (Test) | Recall    | Precision |
|---------------------|-----------------|-----------------|-----------|-----------|
| Random Forest       | 0.873           | 0.519           | 0.609     |   0.452   |
| XGBoost             | 0.870           | 0.516           | 0.614     |   0.445   |
| Logistic Regression | 0.833           | 0.465           | 0.643     |   0.364   |

Best Model Random Forest dipilih karena memiliki keseimbangan terbaik antara Precision dan Recall (F1-Score tertinggi).
