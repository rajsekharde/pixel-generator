widthInput = document.getElementById('widthInput')
heightInput = document.getElementById('heightInput')

// fetch matrix byte array and render as a 2d canvas
async function renderMatrix() {
    const width = Number(widthInput.value);
    const height = Number(heightInput.value);

    const res = await fetch(`/matrix-bytes?width=${width}&height=${height}`);
    if (!res.ok) {
        console.error('Fetch failed:', res.status);
        return;
    }

    const resWidth = Number(res.headers.get('Width'));
    const resHeight = Number(res.headers.get('Height'));
    const buffer = await res.arrayBuffer();

    const canvas = document.getElementById('view');
    canvas.width = resWidth;
    canvas.height = resHeight;
    const ctx = canvas.getContext('2d');

    const pixels = new Uint8ClampedArray(buffer);
    const imgData = new ImageData(pixels, resWidth, resHeight);
    ctx.putImageData(imgData, 0, 0);

    widthInput.value = resWidth
    heightInput.value = resHeight
}


document.getElementById('renderBtn').addEventListener('click', renderMatrix);
renderMatrix();


function shortId(length = 5) {
    const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
    let out = '';
    for (let i = 0; i < length; i++) {
        out += chars[Math.floor(Math.random() * chars.length)];
    }
    return out;
}

// download canvas contents as a PNG image
document.getElementById('downloadBtn').addEventListener('click', () => {
    const canvas = document.getElementById('view');
    const width = canvas.width;
    const height = canvas.height;
    const id = shortId(5);

    canvas.toBlob((blob) => {
        if (!blob) return;
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `texture-${width}x${height}-${id}.png`;
        link.click();
        URL.revokeObjectURL(url);
    }, 'image/png');
});