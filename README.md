# Pixel Generator: Generate 2D matrix of pixel values and download as an image

## Stages

2D matrix generation
- Each pixel has R, G, B, A values of type 8-bit uint
- The values are calculated by some mathematical function
- A byte-array buffer of size (width * height * 4) stores the pixel values at appropriate indices
- Size of each pixel: 8-bit * 4 = 32 bits / 4 bytes
- Size of matrix: width * height * 4 bytes

Matrix transportation
- The generated matrix is sent to client as a byte array payload using HTTP header 'Content-Type: application/octet-stream'
- The byte array is loaded directly into memory by the browser, avoiding parsing overhead

Image rendering & download
- The frontend wraps the incoming byte buffer in a 'Uint8ClampedArray' and paints it into an HTML Canvas element
- The canvas contents are converted to a PNG image and downloaded by the client
- The canvas is converted into a lossless PNG blob and downloaded with a filename containing image size and a short random suffix


## Running the application
- Git
- Go (version specified in `go.mod`)

Clone the repository
```bash
git clone https://github.com/rajsekharde/pixel-generator
cd pixel-generator
```

Install Go dependencies
```bash
go mod download
```

Run the backend server
```bash
go run .
```

Open http://localhost:8000 in a browser to generate and download textures. Valid dimensions are 1 to 1024 (inclusive); values outside this range fall back to 512.