
from flask import Flask, render_template

app = Flask(__name__)

# DATA MAHASISWA
mahasiswa = [
    {
        "nama": "Moch Satria Firmansyah",
        "nbi": "1482300028",
        "prodi": "Sistem dan Teknologi Informasi",
        "ipk": 3.65
    },
    {
        "nama": "Andi Pratama",
        "nbi": "1482300029",
        "prodi": "Sistem dan Teknologi Informasi",
        "ipk": 3.70
    },
    {
        "nama": "Budi Santoso",
        "nbi": "1482300030",
        "prodi": "Sistem dan Teknologi Informasi",
        "ipk": 3.45
    },
    {
        "nama": "Citra Amelia",
        "nbi": "1482300031",
        "prodi": "Sistem dan Teknologi Informasi",
        "ipk": 3.80
    },
    {
        "nama": "Dina Putri",
        "nbi": "1482300032",
        "prodi": "Sistem dan Teknologi Informasi",
        "ipk": 3.55
    }
]

total_mata_kuliah = 4


# HALAMAN PROFIL
@app.route("/")
def index():
    return render_template("profile.html")


# HALAMAN DASHBOARD ADMIN
@app.route("/dashboard")
def dashboard():

    total_mahasiswa = len(mahasiswa)

    rata_rata_ipk = sum(
        mhs["ipk"] for mhs in mahasiswa
    ) / total_mahasiswa

    return render_template(
        "dashboard.html",
        mahasiswa=mahasiswa,
        total_mahasiswa=total_mahasiswa,
        total_mata_kuliah=total_mata_kuliah,
        rata_rata_ipk=round(rata_rata_ipk, 2)
    )


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)