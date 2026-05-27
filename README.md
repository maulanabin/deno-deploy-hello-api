# Deno Deploy Hello API
## Struktur File

```txt
deno-deploy-hello-api/
├── main.js
├── deno.json
├── .gitignore
└── README.md
```

## Endpoint

| Endpoint | Keterangan |
|---|---|
| `/` | Halaman utama sederhana |
| `/api/hello` | Response JSON hello world |
| `/api/status` | Cek status aplikasi |
| `/api/time` | Menampilkan waktu server dalam format ISO |

## Menjalankan Secara Lokal

Pastikan Deno sudah terinstall, lalu jalankan:

```bash
deno task start
```

Atau langsung:

```bash
deno run --allow-net main.js
```

Buka browser:

```txt
http://localhost:8000
http://localhost:8000/api/hello
```